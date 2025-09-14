import HandleError from "../utils/handleError.js";


export default (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";

  //castError
  if (err.name === "CastError") {
    const message = `Resource not found`;
    err = new HandleError(message, 404);
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message
  });
};