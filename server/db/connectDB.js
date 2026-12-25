import mongoose from 'mongoose';

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI environment variable is missing on Vercel.');
    }

    cached.promise = mongoose
      .connect(process.env.MONGO_URI, {
        bufferCommands: false, // Fails fast instead of hanging for 10 seconds
        serverSelectionTimeoutMS: 5000,
      })
      .then((mongooseInstance) => {
        console.log('[DB] MongoDB connected');
        return mongooseInstance;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
};

export default connectDB;
