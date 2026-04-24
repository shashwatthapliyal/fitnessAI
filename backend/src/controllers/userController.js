const User = require('../models/User');
const { formatResponse } = require('../utils/responseFormatter');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json(formatResponse(false, 'User not found'));
    }
    res.json(formatResponse(true, 'Profile retrieved', {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        profile: user.profile,
      },
    }));
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, { profile: updates, updatedAt: Date.now() }, { new: true });
    res.json(formatResponse(true, 'Profile updated', {
      user: {
        id: user._id,
        profile: user.profile,
      },
    }));
  } catch (error) {
    next(error);
  }
};