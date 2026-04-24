const Workout = require('../models/Workout');
const aiService = require('../services/aiService');
const { formatResponse } = require('../utils/responseFormatter');

exports.getWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.find({ user: req.user.id });
    res.json(formatResponse(true, 'Workouts retrieved', { workouts }));
  } catch (error) {
    next(error);
  }
};

exports.createWorkout = async (req, res, next) => {
  try {
    const workoutData = { ...req.body, user: req.user.id };
    const workout = new Workout(workoutData);
    await workout.save();
    res.status(201).json(formatResponse(true, 'Workout created', { workout }));
  } catch (error) {
    next(error);
  }
};

exports.getRecommendations = async (req, res, next) => {
  try {
    const recommendations = await aiService.getWorkoutRecommendations(req.user.id);
    res.json(formatResponse(true, 'Recommendations retrieved', { recommendations }));
  } catch (error) {
    next(error);
  }
};