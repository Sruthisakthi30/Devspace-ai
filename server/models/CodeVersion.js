const mongoose = require('mongoose');

const CodeVersionSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      default: 'javascript',
    },
    versionNumber: {
      type: Number,
      required: true,
    },
    changeDescription: {
      type: String,
      default: 'Updated code snippet in workspace',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.CodeVersion || mongoose.model('CodeVersion', CodeVersionSchema);
