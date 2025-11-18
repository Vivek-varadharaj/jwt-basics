const UnauthenticatedError = require('./authentication-error');

const BadRequestError = require('./bad-request-error');
const CustomApiError = require('./custom-api-error');

module.exports = {
  UnauthenticatedError,
  BadRequestError,
  CustomApiError,
};
