import catchAsyncError from "../middleware/catchAsyncError.js";
import handleError from "../utils/handleError.js";
import User from "../models/User.js";
import { v2 as cloudinary } from "cloudinary";
import crypto from "crypto";

// User Controllers
export const profile = catchAsyncError(async (req, res, next) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return next(new handleError("user not found", 404));
  }

  res.status(200).json({
    success: true,
    message: "user get successfully",
    user,
  });
});
export const updateProfile = catchAsyncError(async (req, res, next) => {
  const { name, email, avatar } = req.body;

  const updateInfo = {
    name,
    email,
  };

  if (avatar !== "") {
    const user = await User.findById(req.user.id);
    const imgId = user.avatar.public_id;
    await cloudinary.uploader.destroy(imgId);
    const myCloud = await cloudinary.uploader.upload(avatar, {
      folder: "avatar",
    });

    updateInfo.avatar = {
      public_id: myCloud.public_id,
      url: myCloud.secure_url,
    };
  }

  const user = await User.findByIdAndUpdate(req.user.id, updateInfo, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return next(new handleError("user not found", 404));
  }

  res.status(200).json({
    success: true,
    message: "User profile update successfully",
    user,
  });
});
export const updatePassword = catchAsyncError(async (req, res, next) => {
  const { oldPassword, newPassword, confirmPassword } = req.body;

  const user = await User.findById(req.user.id).select("+password");

  if (!user) {
    return next(new handleError("user not found", 404));
  }

  const checkPasswordMatch = await user.comparePassword(oldPassword);

  if (!checkPasswordMatch) {
    return next(new handleError("old password is incorrect", 401));
  }

  if (newPassword !== confirmPassword) {
    return next(
      new handleError("confirm password  password is not match", 400),
    );
  }

  user.password = newPassword;
  await user.save();

  res.status(200).json({
    success: true,
    message: "User password update successfully",
  });
});
