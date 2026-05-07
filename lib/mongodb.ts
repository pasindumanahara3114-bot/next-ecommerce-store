import mongoose from 'mongoose';

// Grab the URI from our environment variables
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

// In TypeScript, we use the global object to cache our database connection across hot-reloads.
// We are defining a custom type for our cached mongoose connection here.
interface MongooseCache {
  conn: mongoose.Connection | null;
  promise: Promise<mongoose.Connection> | null;
}

// Ensure the global object has our mongoose cache
let cached: MongooseCache = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

export async function connectToDatabase() {
  // If we already have a connection, return it immediately (saves time and resources)
  if (cached.conn) {
    return cached.conn;
  }

  // If a connection is currently being established, wait for it
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    // Connect to MongoDB and store the promise in our cache
    cached.promise = mongoose.connect(MONGODB_URI as string, opts).then((mongoose) => {
      console.log('Successfully connected to MongoDB Compass!');
      return mongoose.connection;
    });
  }
  
  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}