import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import generateRoute from './routes/generateRoute.js';
import imageRoute from './routes/imageRoute.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increased limit for base64 images

// Database Connection
connectDB();

// Routes
app.use('/api/generate', generateRoute);
app.use('/api/images', imageRoute);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});