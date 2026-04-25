import Image from '../models/Image.js';

export const getAllImages = async (req, res) => {
    try {
        // Fetch all images sorted by newest first
        const images = await Image.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, images });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch images' });
    }
};