const Task = require('../models/Task');
const Project = require('../models/Project');
const ProjectActivity = require('../models/ProjectActivity');
const Notification = require('../models/Notification');

// Recalculate project progress helper
const updateProjectProgress = async (projectId) => {
  const tasks = await Task.find({ project: projectId });
  if (tasks.length === 0) return;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const progress = Math.round((completed / tasks.length) * 100);
  await Project.findByIdAndUpdate(projectId, { progress });
};

// Get Tasks
exports.getTasks = async (req, res) => {
  try {
    const { projectId } = req.query;
    let query = {};
    if (projectId) query.project = projectId;

    const tasks = await Task.find(query)
      .populate('assignedTo', 'name email avatar')
      .populate('project', 'title')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: tasks.length, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create Task
exports.createTask = async (req, res) => {
  try {
    const { title, description, project, assignedTo, priority, deadline, labels } = req.body;

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo: assignedTo || req.user._id || req.user.id,
      priority: priority || 'Medium',
      deadline: deadline || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      labels: labels || ['Feature'],
    });

    await updateProjectProgress(project);

    await ProjectActivity.create({
      project,
      user: req.user._id || req.user.id,
      action: 'Task Created',
      details: `Created task "${task.title}"`,
    });

    if (assignedTo && assignedTo.toString() !== (req.user._id || req.user.id).toString()) {
      await Notification.create({
        user: assignedTo,
        type: 'task_assigned',
        message: `You were assigned task "${task.title}"`,
      });
    }

    const populatedTask = await Task.findById(task._id).populate('assignedTo', 'name avatar');

    res.status(201).json({ success: true, task: populatedTask });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const oldStatus = task.status;
    task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('assignedTo', 'name email avatar')
      .populate('project', 'title');

    await updateProjectProgress(task.project._id || task.project);

    if (oldStatus !== task.status) {
      await ProjectActivity.create({
        project: task.project._id || task.project,
        user: req.user._id || req.user.id,
        action: 'Task Status Updated',
        details: `Moved task "${task.title}" to ${task.status}`,
      });
    }

    res.json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const projectId = task.project;
    await task.deleteOne();
    await updateProjectProgress(projectId);

    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
