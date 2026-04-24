const authService = require('../services/authService');
const { formatResponse } = require('../utils/responseFormatter');

exports.register = async (req, res, next) => {
  try {
    const { user, token, refreshToken } = await authService.register(req.body);
    res.status(201).json(formatResponse(true, 'User registered successfully', {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      token,
      refreshToken,
    }));
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token, refreshToken } = await authService.login(email, password);
    res.json(formatResponse(true, 'Login successful', {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      token,
      refreshToken,
    }));
  } catch (error) {
    next(error);
  }
};

exports.logout = async (req, res) => {
  // In a real app, you might want to blacklist the token
  res.json(formatResponse(true, 'Logout successful'));
};

exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const { token } = await authService.refreshToken(refreshToken);
    res.json(formatResponse(true, 'Token refreshed', { token }));
  } catch (error) {
    next(error);
  }
};