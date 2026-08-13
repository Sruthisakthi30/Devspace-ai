const { analyzeCode } = require('../services/aiCodeReviewService');

exports.reviewCode = async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || code.trim() === '') {
      return res.status(400).json({ success: false, message: 'Please provide code for review' });
    }

    const reviewResult = await analyzeCode(code, language || 'javascript');

    res.json({
      success: true,
      review: reviewResult,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
