import express from "express";
const router = express.Router();
import {
  authMiddleware,
  roleBaseAccess,
} from "../middleware/authMiddleware.js";
import {
  allUsers,
  singleUser,
  updateUser,
  deleteUser,
} from "../controllers/adminController.js";

// Admin Routes
router.get("/admin/users", authMiddleware, roleBaseAccess("admin"), allUsers)
;
router.get(
  "/admin/user/:id",
  authMiddleware,
  roleBaseAccess("admin"),
  singleUser,
);

router.put(
  "/admin/user/:id",
  authMiddleware,
  roleBaseAccess("admin"),
  updateUser,
);

router.delete(
  "/admin/user/:id",
  authMiddleware,
  roleBaseAccess("admin"),
  deleteUser,
);

export default router;
