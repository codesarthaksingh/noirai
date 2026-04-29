// Service to handle AI image generation
// Primary: Google Gemini 2.5 Flash (Free Tier)
// Fallback: Pollinations.ai (Free, no key needed)

import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const geminiApiKey = process.env.GEMINI_API_KEY;
const genAI = geminiApiKey ? new GoogleGenerativeAI(geminiApiKey) : null;

// --- Style Modifiers (shared) ---
const styleModifiers = {
    anime: "anime artwork, anime style, vibrant colors, highly detailed, studio quality",
    cartoon: "cartoonish illustration, 2d vector art, flat colors, clean lines, professional",
    "3d": "3d render, unreal engine 5, octane render, cinematic lighting, volumetric",
    realistic: "photorealistic, 8k resolution, highly detailed, natural lighting, sharp focus"
};

function withTimeout(promise, timeoutMs, label) {
    let timeoutId;
    const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => {
            reject(new Error(`${label} timed out after ${timeoutMs}ms`));
        }, timeoutMs);
    });

    return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timeoutId));
}

// --- PRIMARY: Google Gemini ---
async function generateWithGemini(prompt, style, size) {
    if (!genAI) {
        throw new Error("GEMINI_API_KEY is missing");
    }

    const finalPrompt = `Generate an image of: ${prompt}, ${styleModifiers[style] || ''}, masterpiece, best quality`;

    let aspectHint = '';
    if (size === 'portrait') {
        aspectHint = ', portrait orientation, vertical composition';
    } else if (size === 'landscape') {
        aspectHint = ', landscape orientation, horizontal composition, wide shot';
    } else {
        aspectHint = ', square composition';
    }

    const preferredModel = process.env.GEMINI_MODEL || "gemini-2.5-flash-image";
    const modelCandidates = [
        preferredModel,
        "gemini-2.5-flash-image",
        "gemini-3.1-flash-image-preview"
    ];

    let lastError = null;

    for (const modelName of modelCandidates) {
        try {
            console.log(`Trying Gemini model: ${modelName}`);
            const model = genAI.getGenerativeModel({
                model: modelName,
                generationConfig: {
                    responseModalities: ["IMAGE", "TEXT"]
                }
            });

            const result = await model.generateContent(finalPrompt + aspectHint);
            const response = result.response;
            const parts = response?.candidates?.[0]?.content?.parts || [];

            for (const part of parts) {
                if (part.inlineData?.data) {
                    const mimeType = part.inlineData.mimeType || 'image/png';
                    return `data:${mimeType};base64,${part.inlineData.data}`;
                }
            }

            throw new Error(`No image returned from model ${modelName}`);
        } catch (error) {
            lastError = error;
        }
    }

    throw new Error(`Gemini image generation failed: ${lastError?.message || 'unknown error'}`);
}

// --- FALLBACK: Pollinations.ai ---
async function generateWithPollinations(prompt, style, size) {
    const finalPrompt = encodeURIComponent(`${prompt}, ${styleModifiers[style] || ''}, masterpiece, best quality`);
    const randomSeed = Math.floor(Math.random() * 1000000);

    let width = 1024;
    let height = 1024;

    if (size === 'portrait') {
        width = 768;
        height = 1024;
    } else if (size === 'landscape') {
        width = 1024;
        height = 768;
    }

    const url = `https://image.pollinations.ai/prompt/${finalPrompt}?width=${width}&height=${height}&nologo=true&seed=${randomSeed}`;
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'image/jpeg'
        }
    });

    if (!response.ok) {
        throw new Error(`Pollinations failed. Status: ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    return `data:image/jpeg;base64,${buffer.toString('base64')}`;
}

// --- MAIN EXPORT: Gemini primary, Pollinations fallback ---
export const generateImageFromAPI = async (prompt, style, size) => {
    try {
        console.log("⚡ Attempting Gemini 2.5 Flash...");
        const image = await withTimeout(
            generateWithGemini(prompt, style, size),
            20000,
            "Gemini request"
        );
        console.log("✅ Gemini succeeded!");
        return image;
    } catch (geminiError) {
        console.warn("⚠️ Gemini failed:", geminiError.message);
        console.log("🔄 Falling back to Pollinations.ai...");

        try {
            const image = await withTimeout(
                generateWithPollinations(prompt, style, size),
                20000,
                "Pollinations request"
            );
            console.log("✅ Pollinations succeeded!");
            return image;
        } catch (pollinationsError) {
            console.error("❌ Pollinations also failed:", pollinationsError.message);
            throw new Error("Both Gemini and Pollinations failed to generate an image. Please try again.");
        }
    }
};