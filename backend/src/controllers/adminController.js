const User = require('../models/User');
const { formatResponse } = require('../utils/responseFormatter');

exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json(formatResponse(true, 'Users retrieved', { users }));
  } catch (error) {
    next(error);
  }
};