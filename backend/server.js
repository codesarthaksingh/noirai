import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import generateRoute from './routes/generateRoute.js';
import imageRoute from './routes/imageRoute.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increased limit for base64 images

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Database Connection
<<<<<<< HEAD
connectDB().then((connected) => {
    if (!connected) {
        console.warn('MongoDB unavailable. API routes needing database may fail until connection is restored.');
    }
});
=======
connectDB();
>>>>>>> fbb71b44400e9534614a58ce3dcdc96206153b35

// Routes
app.use('/api/generate', generateRoute);
app.use('/api/images', imageRoute);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});