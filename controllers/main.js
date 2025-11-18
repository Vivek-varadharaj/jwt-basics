const { BadRequestError } = require('../errors');

const jwt = require('jsonwebtoken');

const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    throw new BadRequestError('Please provide username and password');
  }
  const id = new Date().getDate();

  const token = jwt.sign({ username, id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  res
    .status(200)
    .json({ username: username, token: token, message: 'User created' });
};

const dashboard = async (req, res) => {
  const user = req.user;
  res.status(200).json(user);
};

module.exports = {
  login,
  dashboard,
};
