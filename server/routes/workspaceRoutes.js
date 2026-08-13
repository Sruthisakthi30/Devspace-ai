const express = require('express');
const router = express.Router();
const { saveCodeVersion, getCodeVersions } = require('../controllers/codeWorkspaceController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/save', saveCodeVersion);
router.get('/versions/:projectId', getCodeVersions);

module.exports = router;
