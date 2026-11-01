import catchAsyncError from "../middleware/catchAsyncError.js";
import handleError from "../utils/handleError.js";
import { v2 as cloudinary } from "cloudinary";
import sendToken from "../utils/sendToken.js";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

// Auth Controllers
export const userRegister = catchAsyncError(async (req, res, next) => {
  const { name, email, password, avatar } = req.body;

  if (!name || !email || !password || !avatar) {
    return next(new handleError("All fields are required", 400));
  }

  const userExist = await User.findOne({ email });

  if (userExist) {
    return next(
      new handleError("user already register, please login to continue", 400),
    );
  }

  const result = await cloudinary.uploader.upload(avatar, {
    folder: "avatar",
  });

  const user = await User.create({
    name,
    email,
    password,
    avatar: {
      public_id: result.public_id,
      url: result.url,
    },
  });

  await sendToken(user, res, 200);
});
export const userLogin = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(
      new handleError("user not register, please register to continue", 401),
    );
  }

  const passwordValid = await user.comparePassword(password);

  if (!passwordValid) {
    return next(new handleError("Invalid email or password", 400));
  }

  sendToken(user, res, 200);
});
export const forgotPassword = catchAsyncError(async (req, res, next) => {
  let resetToken;
  const { email } = req.body;

  if (!email) {
    return next(new handleError("Email is required", 400));
  }

  const user = await User.findOne({ email });

  if (!user) {
    return next(new handleError("User not found", 400));
  }

  try {
    resetToken = await user.generatePasswordResetToken();
    await user.save({ validateBeforeSave: false });
  } catch (error) {
    return next(
      new handleError(
        "could not save reset token, please try again later",
        500,
      ),
    );
  }

  const resetPasswordUrl = `${process.env.FRONTEND_URL}/resetPassword/${resetToken}`,
    message = `
Hello ${user.name},

You requested a password reset.

Click here:
${resetPasswordUrl}

This link expires in 30 minutes.

If you didn't request this, ignore this email.
`;
  try {
    await sendEmail({
      email: user.email,
      subject: "Reset Password Request",
      message: message,
    });

    res.status(200).json({
      success: true,
      message: `Email is sent ${user.email}`,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return res
      .status(500)
      .json({ message: " Email couldn't be sent, please try again later" });
  }
});
export const resetPassword = catchAsyncError(async (req, res, next) => {
  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return next(new handleError("user not found", 400));
  }

  const { newPassword, confirmPassword } = req.body;

  if (newPassword !== confirmPassword) {
    return next(new handleError("password not match", 400));
  }

  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();
  sendToken(user, res, 200);
});
export const refreshToken = catchAsyncError(async (req, res, next) => {
  const { refreshToken: token } = req.cookies;

  if (!token) {
    return next(new handleError("Unauthorized", 401));
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
  } catch (err) {
    return next(new handleError("Invalid or expired token", 401));
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    "refreshTokens.token": hashedToken,
  });

  if (!user) {
    return next(new handleError("User not found or token reused", 404));
  }

  user.refreshTokens = user.refreshTokens.filter(
    (t) => t.token !== hashedToken,
  );

  // generate new tokens
  const accessToken = user.generateAccessToken();
  const newRefreshToken = user.generateRefreshToken();

  const newHashedToken = crypto
    .createHash("sha256")
    .update(newRefreshToken)
    .digest("hex");

  user.refreshTokens.push({ token: newHashedToken });

  await user.save();

  const isProduction = process.env.NODE_ENV === "production";

  res
    .cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      path: "/",
      maxAge: 15 * 60 * 1000,
    })
    .cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .status(200)
    .json({
      success: true,
      message: "Token refreshed",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
      },
    });
});
export const logout = catchAsyncError(async (req, res, next) => {
  const { refreshToken: token } = req.cookies;

  const options = {
    httpOnly: true,
    path: "/",
    maxAge: 0,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  };

  if (!token) {
    return res
      .status(200)
      .cookie("accessToken", null, options)
      .cookie("refreshToken", null, options)
      .json({
        success: true,
        message: "Logged out successfully",
      });
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    "refreshTokens.token": hashedToken,
  });

  if (user) {
    user.refreshTokens = user.refreshTokens.filter(
      (t) => t.token !== hashedToken,
    );
    await user.save({ validateBeforeSave: false });
  }

  return res
    .status(200)
    .cookie("accessToken", null, options)
    .cookie("refreshToken", null, options)
    .json({
      success: true,
      message: "Logged out successfully",
    });
});
