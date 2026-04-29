// Service to handle AI image generation
// Primary: Google Gemini 2.5 Flash (Free Tier)
// Fallback: Pollinations.ai (Free, no key needed)

import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

<<<<<<< HEAD
const geminiApiKey = process.env.GEMINI_API_KEY;
const genAI = geminiApiKey ? new GoogleGenerativeAI(geminiApiKey) : null;
=======
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35

// --- Style Modifiers (shared) ---
const styleModifiers = {
    anime: "anime artwork, anime style, vibrant colors, highly detailed, studio quality",
    cartoon: "cartoonish illustration, 2d vector art, flat colors, clean lines, professional",
    "3d": "3d render, unreal engine 5, octane render, cinematic lighting, volumetric",
    realistic: "photorealistic, 8k resolution, highly detailed, natural lighting, sharp focus"
};

<<<<<<< HEAD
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

=======
// --- PRIMARY: Google Gemini ---
async function generateWithGemini(prompt, style, size) {
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
    const finalPrompt = `Generate an image of: ${prompt}, ${styleModifiers[style] || ''}, masterpiece, best quality`;

    let aspectHint = '';
    if (size === 'portrait') {
        aspectHint = ', portrait orientation, vertical composition';
    } else if (size === 'landscape') {
        aspectHint = ', landscape orientation, horizontal composition, wide shot';
    } else {
        aspectHint = ', square composition';
    }

<<<<<<< HEAD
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
=======
    const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash-image",
        generationConfig: {
            responseModalities: ["image", "text"],
        }
    });

    const result = await model.generateContent(finalPrompt + aspectHint);
    const response = result.response;

    if (!response.candidates || response.candidates.length === 0) {
        throw new Error("No response from Gemini API");
    }

    const parts = response.candidates[0].content.parts;

    for (const part of parts) {
        if (part.inlineData) {
            const mimeType = part.inlineData.mimeType || 'image/png';
            const base64Data = part.inlineData.data;
            return `data:${mimeType};base64,${base64Data}`;
        }
    }

    throw new Error("No image was generated in the Gemini response.");
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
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
<<<<<<< HEAD
=======

>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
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
<<<<<<< HEAD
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
=======
    const base64Image = `data:image/jpeg;base64,${buffer.toString('base64')}`;

    return base64Image;
}

// --- MAIN EXPORT: Try Gemini first, fallback to Pollinations ---
export const generateImageFromAPI = async (prompt, style, size) => {
    try {
        console.log("⚡ Attempting Gemini 2.5 Flash...");
        const image = await generateWithGemini(prompt, style, size);
        console.log("✅ Gemini succeeded!");
        return image;
    } catch (geminiError) {
        console.warn("⚠️  Gemini failed:", geminiError.message);
        console.log("🔄 Falling back to Pollinations.ai...");

        try {
            const image = await generateWithPollinations(prompt, style, size);
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
            console.log("✅ Pollinations succeeded!");
            return image;
        } catch (pollinationsError) {
            console.error("❌ Pollinations also failed:", pollinationsError.message);
            throw new Error("Both Gemini and Pollinations failed to generate an image. Please try again.");
        }
    }
};