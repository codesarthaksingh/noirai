import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
    prompt: { type: String, required: true },
    imageUrl: { type: String, required: true }, // Storing as Base64 for this demo
    style: { type: String, default: 'realistic' },
    size: { type: String, default: 'square' },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Image', imageSchema);