const Project = require('../models/Project');
const Task = require('../models/Task');
const Issue = require('../models/Issue');
const ProjectActivity = require('../models/ProjectActivity');
const User = require('../models/User');
const { calculateProjectHealth } = require('../services/healthScoreService');

// Get All Projects for logged in user (or public projects)
exports.getProjects = async (req, res) => {
  try {
    const { status, priority, search, sort } = req.query;
    const userId = req.user._id || req.user.id;

    let query = {
      $or: [{ owner: userId }, { 'collaborators.user': userId }],
    };

    if (status && status !== 'All') {
      query.status = status;
    }
    if (priority && priority !== 'All') {
      query.priority = priority;
    }
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    let sortOptions = { createdAt: -1 };
    if (sort === 'deadline') sortOptions = { deadline: 1 };
    if (sort === 'health') sortOptions = { healthScore: -1 };
    if (sort === 'progress') sortOptions = { progress: -1 };

    const projects = await Project.find(query)
      .populate('owner', 'name email avatar')
      .populate('collaborators.user', 'name email avatar')
      .sort(sortOptions);

    res.json({ success: true, count: projects.length, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Single Project by ID
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', 'name email avatar role')
      .populate('collaborators.user', 'name email avatar role');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Fetch tasks & issues to calculate dynamic project health
    const tasks = await Task.find({ project: project._id }).populate('assignedTo', 'name avatar');
    const issues = await Issue.find({ project: project._id }).populate('assignedTo reporter', 'name avatar');

    const { healthScore, healthStatus } = calculateProjectHealth(project, tasks, issues);

    // Update if score changed
    if (project.healthScore !== healthScore || project.healthStatus !== healthStatus) {
      project.healthScore = healthScore;
      project.healthStatus = healthStatus;
      await project.save();
    }

    const activities = await ProjectActivity.find({ project: project._id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      project,
      tasks,
      issues,
      activities,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create Project
exports.createProject = async (req, res) => {
  try {
    const { title, description, priority, deadline, tags, isPublic, repositoryUrl } = req.body;

    const project = await Project.create({
      title,
      description,
      owner: req.user._id || req.user.id,
      priority: priority || 'Medium',
      deadline: deadline || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      tags: tags || ['FullStack', 'MERN'],
      isPublic: !!isPublic,
      repositoryUrl: repositoryUrl || '',
    });

    await ProjectActivity.create({
      project: project._id,
      user: req.user._id || req.user.id,
      action: 'Project Created',
      details: `Created project "${project.title}"`,
    });

    res.status(201).json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Project
exports.updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate('owner', 'name email avatar')
      .populate('collaborators.user', 'name email avatar');

    await ProjectActivity.create({
      project: project._id,
      user: req.user._id || req.user.id,
      action: 'Project Updated',
      details: `Updated details for project "${project.title}"`,
    });

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Project
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    await Task.deleteMany({ project: project._id });
    await Issue.deleteMany({ project: project._id });
    await ProjectActivity.deleteMany({ project: project._id });
    await project.deleteOne();

    res.json({ success: true, message: 'Project and associated items deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add Collaborator
exports.addCollaborator = async (req, res) => {
  try {
    const { email, role } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const collaboratorUser = await User.findOne({ email: email.toLowerCase() });
    if (!collaboratorUser) {
      return res.status(404).json({ success: false, message: 'User with this email not found' });
    }

    // Check if already collaborator
    const exists = project.collaborators.some(
      c => c.user.toString() === collaboratorUser._id.toString()
    );

    if (exists) {
      return res.status(400).json({ success: false, message: 'User is already a collaborator' });
    }

    project.collaborators.push({
      user: collaboratorUser._id,
      role: role || 'developer',
    });

    await project.save();

    await ProjectActivity.create({
      project: project._id,
      user: req.user._id || req.user.id,
      action: 'Collaborator Added',
      details: `${collaboratorUser.name} joined project as ${role || 'developer'}`,
    });

    const updatedProject = await Project.findById(project._id)
      .populate('owner', 'name email avatar')
      .populate('collaborators.user', 'name email avatar');

    res.json({ success: true, project: updatedProject });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
