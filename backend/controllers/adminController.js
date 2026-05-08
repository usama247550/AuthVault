import catchAsyncError from "../middleware/catchAsyncError.js";
import handleError from "../utils/handleError.js";
import User from "../models/User.js";
import { v2 as cloudinary } from "cloudinary";

// Admin Controllers
export const allUsers = catchAsyncError(async (req, res, next) => {
  const users = await User.find();

  if (users.length === 0) {
    return next(new handleError("users not found", 404));
  }

  res.status(200).json({
    success: true,
    message: "users get successfully",
    users,
  });
});
export const singleUser = catchAsyncError(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new handleError("user not found", 404));
  }

  res.status(200).json({
    success: true,
    message: "user get successfully",
    user,
  });
});
export const updateUser = catchAsyncError(async (req, res, next) => {
  const updateRole = {
    role: req.body.role,
  };
  const user = await User.findByIdAndUpdate(req.params.id, updateRole, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return next(new handleError("user not found", 404));
  }

  res.status(200).json({
    success: true,
    message: "User role update successfully",
    user,
  });
});
export const deleteUser = catchAsyncError(async (req, res, next) => {
  let user = await User.findById(req.params.id);

  if (!user) {
    return next(new handleError("user not found", 404));
  }

  if (user.avatar && user.avatar.public_id) {
    const imageId = user.avatar.public_id;
    await cloudinary.uploader.destroy(imageId);
  }

  user = await User.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: "users delete successfully",
    user,
  });
});
