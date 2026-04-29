import Image from '../models/Image.js';
<<<<<<< HEAD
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

=======

export const getAllImages = async (req, res) => {
    try {
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
        // Fetch all images sorted by newest first
        const images = await Image.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, images });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to fetch images' });
    }
};

export const deleteImage = async (req, res) => {
    try {
<<<<<<< HEAD
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ success: false, error: 'Database not connected' });
        }

=======
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35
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