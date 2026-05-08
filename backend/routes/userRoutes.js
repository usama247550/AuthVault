import express from "express";
const router = express.Router();
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  profile,
  updateProfile,
  updatePassword,
} from "../controllers/userControllers.js";

// User Routes
router.get("/profile", authMiddleware, profile);
router.put("/profile/update", authMiddleware, updateProfile);
router.put("/password/update", authMiddleware, updatePassword);

export default router;
