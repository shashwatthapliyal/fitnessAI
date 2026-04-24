const Diet = require('../models/Diet');
const aiService = require('../services/aiService');
const { formatResponse } = require('../utils/responseFormatter');

exports.getDiets = async (req, res, next) => {
  try {
    const diets = await Diet.find({ user: req.user.id });
    res.json(formatResponse(true, 'Diets retrieved', { diets }));
  } catch (error) {
    next(error);
  }
};

exports.createDiet = async (req, res, next) => {
  try {
    const dietData = { ...req.body, user: req.user.id };
    const diet = new Diet(dietData);
    await diet.save();
    res.status(201).json(formatResponse(true, 'Diet created', { diet }));
  } catch (error) {
    next(error);
  }
};

exports.getRecommendations = async (req, res, next) => {
  try {
    const recommendations = await aiService.getDietRecommendations(req.user.id);
    res.json(formatResponse(true, 'Recommendations retrieved', { recommendations }));
  } catch (error) {
    next(error);
  }
};