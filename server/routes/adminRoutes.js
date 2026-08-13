const express = require('express');
const router = express.Router();
const { getAdminStats, updateUserRole } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getAdminStats);
router.put('/users/:id/role', updateUserRole);

module.exports = router;
