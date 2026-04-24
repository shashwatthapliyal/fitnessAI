const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workoutController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', workoutController.getWorkouts);
router.post('/', workoutController.createWorkout);
router.get('/recommendations', workoutController.getRecommendations);

module.exports = router;