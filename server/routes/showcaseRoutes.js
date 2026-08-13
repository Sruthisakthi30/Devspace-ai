const express = require('express');
const router = express.Router();
const { getPublicProjects } = require('../controllers/showcaseController');

// Public route - no auth required
router.get('/projects', getPublicProjects);

module.exports = router;
