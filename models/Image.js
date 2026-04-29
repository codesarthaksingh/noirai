import mongoose from 'mongoose';

const ImageSchema = new mongoose.Schema({
    prompt: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    style: {
        type: String,
        default: 'realistic'
    },
    size: {
        type: String,
        default: 'square'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Avoid OverwriteModelError in Vercel
const Image = mongoose.models.Image || mongoose.model('Image', ImageSchema);

export default Image;
