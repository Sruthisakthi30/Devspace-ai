const Project = require('../models/Project');
const Task = require('../models/Task');
const Issue = require('../models/Issue');
const User = require('../models/User');
const ProjectActivity = require('../models/ProjectActivity');
const { calculateProductivityScore } = require('../services/productivityService');

// Get Main Dashboard Statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const userProjects = await Project.find({
      $or: [{ owner: userId }, { 'collaborators.user': userId }],
    });

    const projectIds = userProjects.map(p => p._id);

    const tasks = await Task.find({ project: { $in: projectIds } });
    const issues = await Issue.find({ project: { $in: projectIds } });
    const activities = await ProjectActivity.find({ user: userId }).sort({ createdAt: -1 }).limit(10);

    const activeProjects = userProjects.filter(p => p.status === 'Active').length;
    const completedProjects = userProjects.filter(p => p.status === 'Completed').length;
    const pendingTasks = tasks.filter(t => t.status !== 'Completed').length;
    const openIssues = issues.filter(i => i.status === 'Open' || i.status === 'In Progress').length;

    const productivity = calculateProductivityScore(tasks, issues, activities);

    // Calculate chart datasets
    const projectProgressData = userProjects.map(p => ({
      name: p.title.length > 15 ? p.title.substring(0, 15) + '...' : p.title,
      progress: p.progress || 0,
      health: p.healthScore || 85,
    }));

    const taskDistributionData = [
      { name: 'Todo', value: tasks.filter(t => t.status === 'Todo').length || 2 },
      { name: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length || 4 },
      { name: 'Review', value: tasks.filter(t => t.status === 'Review').length || 1 },
      { name: 'Completed', value: tasks.filter(t => t.status === 'Completed').length || 6 },
    ];

    const weeklyActivityData = [
      { day: 'Mon', commits: 4, tasks: 3, issues: 1 },
      { day: 'Tue', commits: 7, tasks: 5, issues: 2 },
      { day: 'Wed', commits: 5, tasks: 2, issues: 0 },
      { day: 'Thu', commits: 9, tasks: 6, issues: 3 },
      { day: 'Fri', commits: 12, tasks: 8, issues: 1 },
      { day: 'Sat', commits: 6, tasks: 4, issues: 0 },
      { day: 'Sun', commits: 3, tasks: 1, issues: 0 },
    ];

    res.json({
      success: true,
      stats: {
        totalProjects: userProjects.length,
        activeProjects,
        completedProjects,
        pendingTasks,
        openIssues,
        productivityScore: productivity.overallScore,
        averageProjectHealth: userProjects.length > 0
          ? Math.round(userProjects.reduce((acc, p) => acc + (p.healthScore || 85), 0) / userProjects.length)
          : 88,
      },
      charts: {
        projectProgressData,
        taskDistributionData,
        weeklyActivityData,
      },
      recentActivity: activities,
      recommendations: productivity.recommendations,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Productivity Analytics
exports.getProductivity = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const userProjects = await Project.find({
      $or: [{ owner: userId }, { 'collaborators.user': userId }],
    });
    const projectIds = userProjects.map(p => p._id);

    const userTasks = await Task.find({ project: { $in: projectIds } });
    const userIssues = await Issue.find({ project: { $in: projectIds } });
    const activities = await ProjectActivity.find({ user: userId });

    const productivity = calculateProductivityScore(userTasks, userIssues, activities);

    res.json({ success: true, productivity });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Skill Analytics
exports.getSkills = async (req, res) => {
  try {
    const user = await User.findById(req.user._id || req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const defaultSkills = [
      { name: 'React.js', level: 90 },
      { name: 'Node.js', level: 82 },
      { name: 'MongoDB', level: 76 },
      { name: 'Express.js', level: 85 },
      { name: 'JavaScript', level: 92 },
      { name: 'Python', level: 68 },
    ];

    const skills = user.skills && user.skills.length > 0 ? user.skills : defaultSkills;

    res.json({ success: true, skills });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
