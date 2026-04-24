const express = require('express');
const router = express.Router();

// Import routes
const authRoutes = require('../routes/authRoutes');
const userRoutes = require('../routes/userRoutes');
const dietRoutes = require('../routes/dietRoutes');
const workoutRoutes = require('../routes/workoutRoutes');
const adminRoutes = require('../routes/adminRoutes');

// Use routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/diets', dietRoutes);
router.use('/workouts', workoutRoutes);
router.use('/admin', adminRoutes);

module.exports = router;