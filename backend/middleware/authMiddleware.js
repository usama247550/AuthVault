import jwt from "jsonwebtoken";
import handleError from "../utils/handleError.js";
import User from "../models/User.js";
import catchAsyncError from "./catchAsyncError.js";
const authMiddleware = catchAsyncError(async (req, res, next) => {
  const { accessToken: token } = req.cookies;

  if (!token) {
    return next(new handleError("Unauthorized user", 401));
  }

  let decode;
  try {
    decode = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
  } catch (error) {
    return next(new handleError("Invalid or expired token", 401));
  }

  const user = await User.findById(decode.id).select("-refreshTokens");

  if (!user) {
    return next(new handleError("User not found", 404));
  }
  req.user = user;
  next();
});

const roleBaseAccess = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `${req.user.role} is not allowed to access the resource`,
      });
    }
    next();
  };
};

export { authMiddleware, roleBaseAccess };
