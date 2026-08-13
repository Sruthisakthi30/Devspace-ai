const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    badgeIcon: {
      type: String,
      default: 'Award',
    },
    category: {
      type: String,
      default: 'General',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Achievement || mongoose.model('Achievement', AchievementSchema);
