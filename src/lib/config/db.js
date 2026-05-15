import mongoose from "mongoose";

// Function to connect MongoDB
export const connectDB = async () => {
  // Get MongoDB URL from .env.local
  const MongoDB_URI = process.env.MONGODB_URI;

  // Check if MongoDB URI exists
  // If missing, stop application and show error
  if (!MongoDB_URI) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  // Check if mongoose connection is already stored globally
  // global.mongoose helps reuse connection in Next.js
  let cached = global.mongoose;

  // If no cache exists, create one
  if (!cached) {
    // conn    -> stores successful database connection
    // promise -> stores ongoing connection request

    cached = global.mongoose = {
      conn: null,
      promise: null,
    };
  }

  // If database already connected
  // reuse existing connection
  if (cached.conn) {
    return cached.conn;
  }

  // If no connection is currently happening
  // create new database connection
  if (!cached.promise) {
    // MongoDB connection options
    const opts = {
      // Do not buffer/queue mongoose operations
      // before database gets connected

      // Example:
      // If DB is disconnected and user tries login,
      // mongoose will NOT store request temporarily

      // Instead it throws error immediately

      bufferCommands: false,
    };

    // Create database connection
    // Store connection promise globally

    // Why?
    // Multiple API requests can reuse same promise
    // Prevents duplicate DB connections

    cached.promise = mongoose.connect(MongoDB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    // Wait until MongoDB connection completes
    // Store successful connection

    cached.conn = await cached.promise;
  } catch (e) {
    // If connection fails
    // clear failed promise

    cached.promise = null;

    // Throw actual error
    throw e;
  }

  // Return connected database instance
  return cached.conn;
};
