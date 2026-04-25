import Image from '../models/Image.js';
import { generateImageFromAPI } from '../services/aiService.js';

export const generateImage = async (req, res) => {
    try {
        const { prompt, style, size } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        // 1. Generate image using AI Service (Now we are passing the 'size' variable here!)
        const base64Image = await generateImageFromAPI(prompt, style, size);

        // 2. Save to MongoDB
        const newImage = new Image({
            prompt,
            imageUrl: base64Image,
            style,
            size
        });
        await newImage.save();

        // 3. Return to client
        res.status(201).json({ success: true, image: newImage });
    } catch (error) {
        console.error("Generation Error:", error);
        res.status(500).json({ success: false, error: 'Server error generating image' });
    }
};