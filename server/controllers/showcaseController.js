const Project = require('../models/Project');

exports.getPublicProjects = async (req, res) => {
  try {
    const projects = await Project.find({ isPublic: true })
      .populate('owner', 'name avatar institution department')
      .populate('collaborators.user', 'name avatar')
      .sort({ healthScore: -1, createdAt: -1 });

    res.json({ success: true, count: projects.length, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
