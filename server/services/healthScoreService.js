/**
 * Project Health Score Calculator (0 - 100)
 * Evaluated dynamically based on real project parameters:
 * 1. Progress score (0-25)
 * 2. Task completion ratio (0-25)
 * 3. Issue penalty (-5 per unresolved issue, max 25 penalty)
 * 4. Deadline proximity (days left vs progress)
 * 5. Activity score (0-25)
 */
const calculateProjectHealth = (project, tasks = [], issues = []) => {
  let score = 100;
  const now = new Date();

  // 1. Task Completion Factor
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const overdueTasks = tasks.filter(t => t.deadline && new Date(t.deadline) < now && t.status !== 'Completed').length;

  if (totalTasks > 0) {
    const taskRatio = completedTasks / totalTasks;
    score -= Math.round((1 - taskRatio) * 20);
  }

  // Deduct for overdue tasks
  score -= overdueTasks * 6;

  // 2. Open Issues Penalty
  const openIssues = issues.filter(i => i.status === 'Open' || i.status === 'In Progress');
  const criticalIssues = openIssues.filter(i => i.severity === 'Critical');
  score -= (openIssues.length * 4) + (criticalIssues.length * 8);

  // 3. Deadline Proximity vs Progress
  if (project.deadline) {
    const totalDuration = new Date(project.deadline) - new Date(project.createdAt || Date.now() - 864000000);
    const elapsed = now - new Date(project.createdAt || Date.now() - 864000000);
    const timeRatio = Math.min(Math.max(elapsed / totalDuration, 0), 1);
    const progressRatio = (project.progress || 0) / 100;

    if (timeRatio > 0.6 && progressRatio < 0.4) {
      score -= 15;
    } else if (timeRatio > 0.8 && progressRatio < 0.7) {
      score -= 20;
    }
  }

  // Clamp score between 0 and 100
  score = Math.max(0, Math.min(100, Math.round(score)));

  let healthStatus = 'Healthy';
  if (score < 50) {
    healthStatus = 'Critical';
  } else if (score < 75) {
    healthStatus = 'At Risk';
  }

  return { healthScore: score, healthStatus };
};

module.exports = { calculateProjectHealth };
