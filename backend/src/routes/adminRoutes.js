const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);
// Assume adminMiddleware to check role

router.get('/users', adminController.getUsers);

module.exports = router;