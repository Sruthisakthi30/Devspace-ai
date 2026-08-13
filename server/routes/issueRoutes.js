const express = require('express');
const router = express.Router();
const {
  getIssues,
  createIssue,
  updateIssue,
  addComment,
  deleteIssue,
} = require('../controllers/issueController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.route('/')
  .get(getIssues)
  .post(createIssue);

router.route('/:id')
  .put(updateIssue)
  .delete(deleteIssue);

router.post('/:id/comments', addComment);

module.exports = router;
