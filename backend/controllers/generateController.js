import Image from '../models/Image.js';
import { generateImageFromAPI } from '../services/aiService.js';
<<<<<<< HEAD
import mongoose from 'mongoose';
=======
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35

export const generateImage = async (req, res) => {
    try {
        const { prompt, style, size } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        // 1. Generate image using AI Service (Now we are passing the 'size' variable here!)
        const base64Image = await generateImageFromAPI(prompt, style, size);

<<<<<<< HEAD
        // 2. Save to MongoDB when available
        if (mongoose.connection.readyState !== 1) {
            return res.status(200).json({
                success: true,
                image: {
                    prompt,
                    imageUrl: base64Image,
                    style,
                    size,
                    createdAt: new Date()
                },
                warning: 'Image generated but not saved because database is not connected'
            });
        }

=======
        // 2. Save to MongoDB
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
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
<<<<<<< HEAD
        res.status(500).json({
            success: false,
            error: error?.message || 'Server error generating image'
        });
=======
        res.status(500).json({ success: false, error: 'Server error generating image' });
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
    }
};