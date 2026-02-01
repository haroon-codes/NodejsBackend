class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    //make stackTrace from where the error occurs
    Error.captureStackTrace(this, this.constructor);
  }
}
const error1 = new AppError("the message", 404);
