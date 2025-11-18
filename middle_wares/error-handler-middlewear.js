const CustomApiError = require('../errors/custom-api-error');

const errorHandler = (err, req, res, next) => {
  if (err instanceof CustomApiError) {
    return res
      .status(err.statusCode)
      .json({ message: err.message, statusCode: err.statusCode });
  }
  res.status(500).json({ statusCode: 500, message: err.message });
};

module.exports = errorHandler;
