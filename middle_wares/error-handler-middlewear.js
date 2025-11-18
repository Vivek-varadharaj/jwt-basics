const { StatusCodes } = require('http-status-codes');
const CustomApiError = require('../errors/custom-api-error');

const errorHandler = (err, req, res, next) => {
  if (err instanceof CustomApiError) {
    return res
      .status(err.statusCode)
      .json({ message: err.message, statusCode: err.statusCode });
  }
  res
    .status(StatusCodes.INTERNAL_SERVER_ERROR)
    .json({
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      message: err.message,
    });
};

module.exports = errorHandler;
