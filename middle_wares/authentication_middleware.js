const { UnauthenticatedError } = require('../errors');
const jwt = require('jsonwebtoken');

const authenticationMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(authHeader);

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthenticatedError('Unauthorized');
  }

  try {
    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { id, username } = decoded;

    req.user = { id, username };
    next();
  } catch (error) {
    throw new UnauthenticatedError(error.message);
  }
};

module.exports = authenticationMiddleware;
