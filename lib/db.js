import mongoose from 'mongoose';

// Reuses connection across warm serverless invocations
let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

export const connectDB = async () => {
    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        const uri = process.env.MONGO_URI;
        if (!uri) throw new Error('MONGO_URI is missing');

        cached.promise = mongoose.connect(uri).then(mongoose => mongoose);
    }
    
    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        throw e;
    }

    return cached.conn;
};
