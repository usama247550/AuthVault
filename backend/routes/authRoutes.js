import express from "express";
const router = express.Router();

import {
  userLogin,
  userRegister,
  forgotPassword,
  resetPassword,
  refreshToken,
  logout,
} from "../controllers/authController.js";

// Auth Routes
router.post("/register", userRegister);
router.post("/login", userLogin);
router.post("/password/forgot", forgotPassword);
router.put("/password/reset/:token", resetPassword);
router.post("/refresh-token", refreshToken);
router.get("/logout", logout);

export default router;
