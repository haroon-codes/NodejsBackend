const { appError } = require("../utils/AppError");
const errorHandler = (err, req, res, next) => {
  //known error
  if (err instanceof appError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }
  //unknown Error
  console.error("unexpected Error", err);
  res.status(500).json({
    status: "error",
    message: "something went wrong",
  });
};
module.exports = { errorHandler };
