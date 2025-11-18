const notFound = (req, res, next) => {
  return res.status(404).json('Item not found');
};
module.exports = notFound;
