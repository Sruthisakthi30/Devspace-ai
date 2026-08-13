const CodeVersion = require('../models/CodeVersion');
const ProjectActivity = require('../models/ProjectActivity');

// Save New Code Version
exports.saveCodeVersion = async (req, res) => {
  try {
    const { projectId, code, language, changeDescription } = req.body;

    const previousVersions = await CodeVersion.find({ project: projectId }).sort({ versionNumber: -1 });
    const versionNumber = previousVersions.length > 0 ? previousVersions[0].versionNumber + 1 : 1;

    const version = await CodeVersion.create({
      project: projectId,
      author: req.user._id || req.user.id,
      code,
      language: language || 'javascript',
      versionNumber,
      changeDescription: changeDescription || `Version v${versionNumber} commit`,
    });

    await ProjectActivity.create({
      project: projectId,
      user: req.user._id || req.user.id,
      action: 'Code Committed',
      details: `Saved version v${versionNumber}: ${version.changeDescription}`,
    });

    const populated = await CodeVersion.findById(version._id).populate('author', 'name avatar');

    res.status(201).json({ success: true, version: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Code Versions for Project
exports.getCodeVersions = async (req, res) => {
  try {
    const { projectId } = req.params;

    const versions = await CodeVersion.find({ project: projectId })
      .populate('author', 'name avatar')
      .sort({ versionNumber: -1 });

    res.json({ success: true, count: versions.length, versions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
