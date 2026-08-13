const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');
const Issue = require('../models/Issue');

exports.getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProjects = await Project.countDocuments();
    const activeProjects = await Project.countDocuments({ status: 'Active' });
    const completedProjects = await Project.countDocuments({ status: 'Completed' });
    const totalIssues = await Issue.countDocuments();
    const totalTasks = await Task.countDocuments();

    const users = await User.find().select('-password').sort({ createdAt: -1 });
    const projects = await Project.find().populate('owner', 'name email').sort({ createdAt: -1 });

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalProjects,
        activeProjects,
        completedProjects,
        totalIssues,
        totalTasks,
      },
      users,
      projects,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
