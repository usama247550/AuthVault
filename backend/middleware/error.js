import handleError from "../utils/handleError.js";
const errorMiddleWare = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal server error";

  if (err.name === "CaseError") {
    const message = `Resource not found. Invalid ${err.path}`;
    err = new handleError(message, 400);
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};

export default errorMiddleWare;
