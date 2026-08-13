/**
 * Developer Productivity Score Service
 * Returns overall 0-100 score + detailed metrics & smart recommendations
 */
const calculateProductivityScore = (userTasks = [], userIssues = [], activities = []) => {
  const totalTasks = userTasks.length;
  const completedTasks = userTasks.filter(t => t.status === 'Completed').length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 85;

  const totalIssues = userIssues.length;
  const resolvedIssues = userIssues.filter(i => i.status === 'Resolved' || i.status === 'Closed').length;
  const issueResolutionRate = totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 80;

  const now = new Date();
  const overdueTasks = userTasks.filter(t => t.deadline && new Date(t.deadline) < now && t.status !== 'Completed').length;
  const deadlineAdherenceRate = Math.max(0, 100 - (overdueTasks * 15));

  const activityScore = Math.min(100, 60 + (activities.length * 5));

  const overallScore = Math.round(
    taskCompletionRate * 0.35 +
    issueResolutionRate * 0.25 +
    deadlineAdherenceRate * 0.25 +
    activityScore * 0.15
  );

  // Generate Smart Recommendations based on real data
  const recommendations = [];

  if (overdueTasks > 0) {
    recommendations.push({
      id: 'rec_overdue',
      type: 'warning',
      title: 'Action Required: Overdue Tasks',
      message: `You have ${overdueTasks} overdue task(s). Prioritize completing them or adjust deadlines.`,
    });
  }

  const criticalIssuesCount = userIssues.filter(i => i.severity === 'Critical' && i.status !== 'Closed').length;
  if (criticalIssuesCount > 0) {
    recommendations.push({
      id: 'rec_critical_issue',
      type: 'danger',
      title: 'Critical Issue Unresolved',
      message: `${criticalIssuesCount} critical issue(s) remain open. Focus team efforts on resolving blockers.`,
    });
  }

  if (totalTasks > 0 && completedTasks / totalTasks < 0.5) {
    recommendations.push({
      id: 'rec_collaborate',
      type: 'info',
      title: 'Consider Adding Collaborators',
      message: 'Task completion rate is below 50%. Invite team members to distribute project workload.',
    });
  }

  recommendations.push({
    id: 'rec_skill_upskill',
    type: 'success',
    title: 'Skill Growth Opportunity',
    message: 'Your React and Node.js skills are strong. Consider adding Docker or CI/CD pipelines to your workspace.',
  });

  return {
    overallScore,
    metrics: {
      taskCompletionRate,
      issueResolutionRate,
      deadlineAdherenceRate,
      activityScore,
    },
    recommendations,
  };
};

module.exports = { calculateProductivityScore };
