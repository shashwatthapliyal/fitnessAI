const express = require('express');
const router = express.Router();
const dietController = require('../controllers/dietController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/', dietController.getDiets);
router.post('/', dietController.createDiet);
router.get('/recommendations', dietController.getRecommendations);

module.exports = router;