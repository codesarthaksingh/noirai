import { connectDB } from '../../lib/db.js';
import Image from '../../models/Image.js';

export default async function handler(req, res) {
    // Enable CORS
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

    if (req.method !== 'DELETE') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        await connectDB();
        const { id } = req.query; // in Next.js / Vercel API routes, path params are in req.query
        
        const image = await Image.findByIdAndDelete(id);

        if (!image) {
            return res.status(404).json({ success: false, error: 'Image not found' });
        }

        res.status(200).json({ success: true, message: 'Image deleted successfully' });
    } catch (error) {
        console.error("Delete Error:", error);
        res.status(500).json({ success: false, error: 'Failed to delete image' });
    }
}
