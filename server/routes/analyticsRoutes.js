const express = require('express');
const router = express.Router();
const { getDashboardStats, getProductivity, getSkills } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/productivity', getProductivity);
router.get('/skills', getSkills);

module.exports = router;
