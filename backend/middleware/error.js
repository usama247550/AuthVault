import handleError from "../utils/handleError.js";

/**
 * Express error handling middleware
 * Must be defined AFTER all other middleware and routes
 * 
 * Handles:
 * - Database connection errors (503 Service Unavailable)
 * - Validation errors
 * - Authentication errors
 * - All other application errors
 */
const errorMiddleWare = (err, req, res, next) => {
  // Set default error status code and message
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal server error";

  // Handle CastError (invalid MongoDB ID format)
  if (err.name === "CastError") {
    const message = `Resource not found. Invalid ${err.path}`;
    err = new handleError(message, 400);
  }

  // Handle MongoDB connection errors (503 Service Unavailable)
  // These should NOT reach API routes
  if (err.statusCode === 503) {
    return res.status(503).json({
      success: false,
      message: err.message,
      retryAfter: err.retryAfter || undefined,
    });
  }

  // Standard error response for all other errors
  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};

export default errorMiddleWare;
