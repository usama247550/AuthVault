import mongoose from "mongoose";

let cachedConnection = null;
let connectionFailureTime = null;
const RETRY_DELAY_MS = 5000; // Wait 5 seconds before retrying after failure

/**
 * Connect to MongoDB
 * For serverless environments (Vercel), this reuses existing connections
 * instead of creating new ones on every request
 * 
 * Implements retry logic:
 * - On successful connection: reuse cached connection
 * - On failed connection: throw error immediately
 * - On subsequent request within RETRY_DELAY: throw cached error (fail fast)
 * - After RETRY_DELAY: attempt connection retry
 */
const connectDataBase = async () => {
  const url = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/authvault";

  // Return cached connection if already connected and healthy
  if (cachedConnection && mongoose.connection.readyState === 1) {
    console.log("Using cached MongoDB connection");
    return cachedConnection;
  }

  // If previous connection failed recently, fail fast without retrying immediately
  // This prevents hammering MongoDB with connection attempts
  if (connectionFailureTime) {
    const timeSinceFailure = Date.now() - connectionFailureTime;
    if (timeSinceFailure < RETRY_DELAY_MS) {
      const waitTimeRemaining = RETRY_DELAY_MS - timeSinceFailure;
      const error = new Error(
        `MongoDB connection unavailable. Retry in ${Math.ceil(waitTimeRemaining / 1000)}s`
      );
      error.statusCode = 503;
      error.retryAfter = Math.ceil(waitTimeRemaining / 1000);
      console.error("Connection failure within retry window, failing fast:", error.message);
      throw error;
    }
    // Reset failure time after retry window, allow new connection attempt
    connectionFailureTime = null;
    console.log("Retry window expired, attempting new connection");
  }

  try {
    const data = await mongoose.connect(url, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      // Connection pooling for serverless
      maxPoolSize: 10,
      minPoolSize: 2,
    });
    
    // Clear failure tracking on success
    connectionFailureTime = null;
    cachedConnection = data;
    console.log(`MongoDB connected to ${data.connection.host}`);
    return data;
  } catch (error) {
    // Record failure time for retry logic
    connectionFailureTime = Date.now();
    
    // Clear cached connection if it exists but failed
    cachedConnection = null;
    
    console.error("Database connection failed:", error.message);
    
    // Enhance error with proper status code for HTTP response
    const enhancedError = new Error(
      `Database connection failed: ${error.message}`
    );
    enhancedError.statusCode = 503; // Service Unavailable
    enhancedError.originalError = error;
    
    throw enhancedError;
  }
};

export default connectDataBase;
