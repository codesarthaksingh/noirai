import { connectDB } from '../lib/db.js';
import Image from '../models/Image.js';
import { generateImageFromAPI } from '../lib/aiService.js';

export const maxDuration = 60;

export default async function handler(req, res) {
    // Enable CORS for Vercel Serverless Function
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        await connectDB();

        const { prompt, style, size } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        const base64Image = await generateImageFromAPI(prompt, style, size);

        const newImage = new Image({
            prompt,
            imageUrl: base64Image,
            style,
            size
        });
        await newImage.save();

        res.status(201).json({ success: true, image: newImage });
    } catch (error) {
        console.error("Generation Error:", error);
        res.status(500).json({ success: false, error: 'Server error generating image' });
    }
}