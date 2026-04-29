import Image from '../models/Image.js';
import mongoose from 'mongoose';

export const getAllImages = async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(200).json({
                success: true,
                images: [],
                warning: 'Database not connected'
            });
        }

        // Fetch all images sorted by newest first
        const images = await Image.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, images });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch images' });
    }
};

export const deleteImage = async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ success: false, error: 'Database not connected' });
        }

        const { id } = req.params;
        const image = await Image.findByIdAndDelete(id);

        if (!image) {
            return res.status(404).json({ success: false, error: 'Image not found' });
        }

        res.status(200).json({ success: true, message: 'Image deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to delete image' });
    }
};