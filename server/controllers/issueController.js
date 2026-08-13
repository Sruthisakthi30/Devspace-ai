const Issue = require('../models/Issue');
const ProjectActivity = require('../models/ProjectActivity');
const Notification = require('../models/Notification');

// Get Issues
exports.getIssues = async (req, res) => {
  try {
    const { projectId, severity, status } = req.query;
    let query = {};
    if (projectId) query.project = projectId;
    if (severity && severity !== 'All') query.severity = severity;
    if (status && status !== 'All') query.status = status;

    const issues = await Issue.find(query)
      .populate('reporter assignedTo', 'name avatar email')
      .populate('comments.user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: issues.length, issues });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create Issue
exports.createIssue = async (req, res) => {
  try {
    const { title, description, project, assignedTo, severity } = req.body;

    const issue = await Issue.create({
      title,
      description,
      project,
      reporter: req.user._id || req.user.id,
      assignedTo: assignedTo || req.user._id || req.user.id,
      severity: severity || 'Medium',
      status: 'Open',
    });

    await ProjectActivity.create({
      project,
      user: req.user._id || req.user.id,
      action: 'Issue Reported',
      details: `Reported ${severity} severity issue: "${issue.title}"`,
    });

    if (assignedTo && assignedTo.toString() !== (req.user._id || req.user.id).toString()) {
      await Notification.create({
        user: assignedTo,
        type: 'issue_assigned',
        message: `You were assigned issue "${issue.title}"`,
      });
    }

    const populated = await Issue.findById(issue._id).populate('reporter assignedTo', 'name avatar');
    res.status(201).json({ success: true, issue: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Issue
exports.updateIssue = async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('reporter assignedTo', 'name avatar')
      .populate('comments.user', 'name avatar');

    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }

    res.json({ success: true, issue });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add Comment to Issue
exports.addComment = async (req, res) => {
  try {
    const { content } = req.body;
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }

    issue.comments.push({
      user: req.user._id || req.user.id,
      content,
    });

    await issue.save();

    const updated = await Issue.findById(issue._id)
      .populate('reporter assignedTo', 'name avatar')
      .populate('comments.user', 'name avatar');

    res.json({ success: true, issue: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Issue
exports.deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) {
      return res.status(404).json({ success: false, message: 'Issue not found' });
    }
    await issue.deleteOne();
    res.json({ success: true, message: 'Issue deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
