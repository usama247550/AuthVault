// import dotenv from "dotenv";
// dotenv.config({ path: "./config/config.env" });
// import express from "express";
// const app = express();
// import connectDataBases from "./config/db.js";
// connectDataBases();
// import errorMiddleWare from "./middleware/error.js";
// import authRoutes from "./routes/authRoutes.js";
// import userRoutes from "./routes/userRoutes.js";
// import adminRoutes from "./routes/adminRoutes.js";
// import { v2 as cloudinary } from "cloudinary";
// import fileUpload from "express-fileupload";
// import cookieParser from "cookie-parser";
// import cors from "cors";
// import helmet from "helmet";
// import rateLimit from "express-rate-limit";
// import morgan from "morgan";

// cloudinary.config({
//   cloud_name: process.env.CLOUD_NAME,
//   api_key: process.env.API_KEY,
//   api_secret: process.env.API_SECRET,
// });
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 min
//   max: 100, // max requests
// });

// app.use(helmet());
// const allowedOrigins = [
//   process.env.FRONTEND_URL,
//   "http://localhost:5173",
//   "http://127.0.0.1:5173",
//   ...(process.env.CORS_ORIGINS || "")
//     .split(",")
//     .map((origin) => origin.trim())
//     .filter(Boolean),
// ].filter(Boolean);

// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin || allowedOrigins.includes(origin)) {
//         callback(null, true);
//         return;
//       }

//       callback(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
//   }),
// );
// app.use(limiter);
// app.use(express.json());
// if (process.env.NODE_ENV === "development") {
//   app.use(morgan("dev"));
// }
// app.use(cookieParser());
// app.use(fileUpload());

// app.use("/api/v1", authRoutes);
// app.use("/api/v1", userRoutes);
// app.use("/api/v1", adminRoutes);
// app.use(errorMiddleWare);

// process.on("uncaughtException", (err) => {
//   console.log(err.message);
//   console.log("Server is shutting down due to unhandled promise rejection");
//   process.exit(1);
// });

// const port = process.env.PORT || 3000;
// const server = app.listen(port, () => {
//   console.log(`app running on port ${port}`);
// });

// process.on("unhandledRejection", (err) => {
//   console.error(err.message || err);
//   console.log("server is shutting down due to unhandled promise rejection");
//   if (server && server.close) {
//     server.close(() => {
//       process.exit(1);
//     });
//     return;
//   }
//   process.exit(1);
// });

import dotenv from "dotenv";
import express from "express";
import connectDataBases from "./config/db.js";
import errorMiddleWare from "./middleware/error.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { v2 as cloudinary } from "cloudinary";
import fileUpload from "express-fileupload";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";

// Load environment variables from config/config.env for local development only
if (process.env.NODE_ENV !== "production") {
  dotenv.config({ path: "./config/config.env" });
}

const app = express();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

// Configure allowed CORS origins
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...(process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
].filter(Boolean);

// Middleware setup
app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use(fileUpload());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// Connect to MongoDB BEFORE defining routes
// This ensures DB connection is established before any request hits the routes
// Errors are caught and handled, preventing route execution without database
let dbConnectionPromise;

const connectDB = async (req, res, next) => {
  try {
    // Create/await connection promise (shared across concurrent requests)
    if (!dbConnectionPromise) {
      dbConnectionPromise = connectDataBases();
    }
    
    await dbConnectionPromise;
    next();
  } catch (error) {
    // Clear the promise on error so next request can retry
    dbConnectionPromise = null;
    
    // Pass error to Express error middleware
    // This prevents the request from reaching API routes
    next(error);
  }
};

app.use(connectDB);

// API Routes
app.use("/api/v1", authRoutes);
app.use("/api/v1", userRoutes);
app.use("/api/v1", adminRoutes);

// Error handling middleware (must be last)
app.use(errorMiddleWare);

// Export Express app for Vercel serverless environment
export default app;

// Start server only during local development (npm start)
// This code does NOT run in Vercel serverless environment
if (process.env.NODE_ENV !== "production" && process.env.VERCEL !== "1") {
  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log(`App running on port ${port}`);
  });

  // Handle uncaught exceptions
  process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception:", err.message);
    console.log("Shutting down due to unhandled exception");
    process.exit(1);
  });

  // Handle unhandled promise rejections
  process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection:", err.message || err);
    console.log("Shutting down due to unhandled rejection");
    process.exit(1);
  });
}
