import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import { useNotifications } from '../context/NotificationContext';
import {
  Activity,
  CheckSquare,
  Bug,
  Users,
  Calendar,
  UserPlus,
  ArrowLeft,
  Plus,
  GitBranch,
  Shield,
  Layers,
  Code2,
  Trash2,
  PlusCircle,
  Clock,
  Sparkles,
  Settings as SettingsIcon,
} from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [projectData, setProjectData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  // Collaborator Invite Modal
  const [isCollabModalOpen, setIsCollabModalOpen] = useState(false);
  const [collabEmail, setCollabEmail] = useState('');
  const [collabRole, setCollabRole] = useState('developer');
  const [submittingCollab, setSubmittingCollab] = useState(false);

  // Task Creation Modal
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [taskDeadline, setTaskDeadline] = useState('');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [submittingTask, setSubmittingTask] = useState(false);

  // Issue Creation Modal
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDesc, setIssueDesc] = useState('');
  const [issueSeverity, setIssueSeverity] = useState('Medium');
  const [issueAssignee, setIssueAssignee] = useState('');
  const [submittingIssue, setSubmittingIssue] = useState(false);

  // Project Settings Modal / Form
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStatus, setEditStatus] = useState('Planning');
  const [editPriority, setEditPriority] = useState('Medium');
  const [editDeadline, setEditDeadline] = useState('');
  const [editPublic, setEditPublic] = useState(false);
  const [editRepo, setEditRepo] = useState('');
  const [updatingProject, setUpdatingProject] = useState(false);

  // Confirm delete project modal
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingProject, setDeletingProject] = useState(false);

  const { addToast } = useNotifications();

  const fetchProjectDetail = async () => {
    try {
      const res = await api.get(`/projects/${id}`);
      if (res.data.success) {
        setProjectData(res.data);
        const { project } = res.data;
        setEditTitle(project.title);
        setEditDesc(project.description);
        setEditStatus(project.status);
        setEditPriority(project.priority);
        setEditDeadline(project.deadline ? project.deadline.split('T')[0] : '');
        setEditPublic(project.isPublic);
        setEditRepo(project.repositoryUrl || '');
      }
    } catch (error) {
      console.error(error);
      addToast('Failed to load project details', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectDetail();
  }, [id]);

  const handleAddCollaborator = async (e) => {
    e.preventDefault();
    if (!collabEmail) return addToast('Please enter email address', 'warning');
    setSubmittingCollab(true);
    try {
      const res = await api.post(`/projects/${id}/collaborators`, {
        email: collabEmail,
        role: collabRole,
      });

      if (res.data.success) {
        addToast('Collaborator added successfully!', 'success');
        setIsCollabModalOpen(false);
        setCollabEmail('');
        fetchProjectDetail();
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to add collaborator', 'danger');
    } finally {
      setSubmittingCollab(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!taskTitle) return addToast('Please enter task title', 'warning');
    setSubmittingTask(true);
    try {
      const res = await api.post('/tasks', {
        title: taskTitle,
        description: taskDesc,
        project: id,
        assignedTo: taskAssignee || undefined,
        priority: taskPriority,
        deadline: taskDeadline || undefined,
      });
      if (res.data.success) {
        addToast('Task created successfully!', 'success');
        setIsTaskModalOpen(false);
        setTaskTitle('');
        setTaskDesc('');
        setTaskDeadline('');
        fetchProjectDetail();
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to create task', 'danger');
    } finally {
      setSubmittingTask(false);
    }
  };

  const handleCreateIssue = async (e) => {
    e.preventDefault();
    if (!issueTitle || !issueDesc) return addToast('Please fill all issue fields', 'warning');
    setSubmittingIssue(true);
    try {
      const res = await api.post('/issues', {
        title: issueTitle,
        description: issueDesc,
        project: id,
        severity: issueSeverity,
        assignedTo: issueAssignee || undefined,
      });
      if (res.data.success) {
        addToast('Bug reported successfully!', 'success');
        setIsIssueModalOpen(false);
        setIssueTitle('');
        setIssueDesc('');
        fetchProjectDetail();
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to report issue', 'danger');
    } finally {
      setSubmittingIssue(false);
    }
  };

  const handleUpdateProjectSettings = async (e) => {
    e.preventDefault();
    setUpdatingProject(true);
    try {
      const res = await api.put(`/projects/${id}`, {
        title: editTitle,
        description: editDesc,
        status: editStatus,
        priority: editPriority,
        deadline: editDeadline,
        isPublic: editPublic,
        repositoryUrl: editRepo,
      });
      if (res.data.success) {
        addToast('Project updated successfully!', 'success');
        fetchProjectDetail();
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to update project settings', 'danger');
    } finally {
      setUpdatingProject(false);
    }
  };

  const handleDeleteProject = async () => {
    setDeletingProject(true);
    try {
      const res = await api.delete(`/projects/${id}`);
      if (res.data.success) {
        addToast('Project workspace deleted successfully.', 'success');
        navigate('/projects');
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to delete project', 'danger');
    } finally {
      setDeletingProject(false);
      setIsDeleteOpen(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '3rem', textAlign: 'center' }}>Loading project workspaces...</div>;
  }
  if (!projectData) {
    return <div style={{ padding: '3rem', textAlign: 'center' }}>Project not found.</div>;
  }

  const { project, tasks, issues, activities } = projectData;

  // Compile list of potential assignees (owner + collaborators)
  const assignees = [project.owner, ...(project.collaborators?.map((c) => c.user) || [])].filter(Boolean);

  const getPriorityBadgeClass = (pr) => {
    if (pr === 'Critical') return 'badge-critical';
    if (pr === 'High') return 'badge-danger';
    if (pr === 'Medium') return 'badge-warning';
    return 'badge-info';
  };

  return (
    <div className="animate-fade-in stagger-children">
      {/* Back to Project workspaces */}
      <Link to="/projects" className="btn btn-secondary btn-sm" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
        <ArrowLeft size={16} />
        <span>Back to Projects</span>
      </Link>

      {/* Main Banner Header */}
      <div className="glass-card" style={{ marginBottom: '1.5rem', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '2.1rem', margin: 0 }}>{project.title}</h1>
              <span className={`badge badge-${project.healthStatus ? project.healthStatus.toLowerCase().replace(' ', '-') : 'healthy'}`}>
                Health: {project.healthStatus || 'Healthy'} ({project.healthScore}%)
              </span>
              <span className="badge badge-active">{project.status}</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '850px', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
              {project.description}
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <div>Owner: <strong style={{ color: 'var(--text-primary)' }}>{project.owner?.name}</strong></div>
              <div>Deadline: <strong style={{ color: 'var(--text-primary)' }}>{new Date(project.deadline).toLocaleDateString()}</strong></div>
              <div>Priority: <strong style={{ color: 'var(--text-primary)' }}>{project.priority}</strong></div>
              {project.repositoryUrl && (
                <div>Repo: <a href={project.repositoryUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>Github <ExternalLink size={12} /></a></div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/workspace" className="btn btn-primary">
              <Code2 size={16} />
              <span>Open Code Workspace</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tabs">
        <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          <Activity size={16} />
          <span>Overview</span>
        </button>
        <button className={`tab-btn ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
          <CheckSquare size={16} />
          <span>Tasks ({tasks?.length || 0})</span>
        </button>
        <button className={`tab-btn ${activeTab === 'issues' ? 'active' : ''}`} onClick={() => setActiveTab('issues')}>
          <Bug size={16} />
          <span>Issues ({issues?.length || 0})</span>
        </button>
        <button className={`tab-btn ${activeTab === 'collaborators' ? 'active' : ''}`} onClick={() => setActiveTab('collaborators')}>
          <Users size={16} />
          <span>Collaborators ({1 + (project.collaborators?.length || 0)})</span>
        </button>
        <button className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`} onClick={() => setActiveTab('activity')}>
          <Clock size={16} />
          <span>Activity Timeline</span>
        </button>
        <button className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
          <SettingsIcon size={16} />
          <span>Settings</span>
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'overview' && (
        <div className="animate-fade-in stagger-children">
          <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
            {/* Health Score formula card */}
            <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={18} style={{ color: 'var(--primary)' }} />
                <span>Project health score</span>
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Evaluated dynamically based on completed tasks, overdue items, priority ratings, and active reported bugs.
                </p>
                <div style={{ textAlign: 'center', padding: '1rem 1.5rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', minWidth: '130px' }}>
                  <h2 style={{ fontSize: '2.5rem', margin: 0, fontWeight: 800, color: 'var(--primary)' }}>
                    {project.healthScore}%
                  </h2>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>{project.healthStatus}</span>
                </div>
              </div>
            </div>

            {/* Visual indicators */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem' }}>Workspace Completion Status</h3>
              <div className="progress-label" style={{ marginBottom: '0.5rem' }}>
                <span>Milestones Met</span>
                <strong>{project.progress}%</strong>
              </div>
              <div className="progress-bar" style={{ height: '8px' }}>
                <div className="progress-bar-fill" style={{ width: `${project.progress}%` }} />
              </div>
              <div className="grid-3" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{tasks?.length || 0}</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tasks</span>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--danger)' }}>
                    {issues?.filter((i) => i.status !== 'Closed').length || 0}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Open Bugs</span>
                </div>
                <div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--success)' }}>
                    {project.collaborators?.length + 1 || 1}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Team Size</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick activities & recent tasks */}
          <div className="grid-2">
            <div className="glass-card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Active task list</h3>
              {tasks?.length === 0 ? (
                <EmptyState icon={CheckSquare} title="No Tasks Found" description="Go to the Tasks tab to add items." />
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {tasks?.slice(0, 4).map((t) => (
                    <div key={t._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{t.title}</div>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{t.assignedTo?.name || 'Unassigned'}</span>
                      </div>
                      <span className={`badge ${getPriorityBadgeClass(t.priority)}`}>{t.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass-card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Recent Activities</h3>
              <div className="timeline">
                {activities?.slice(0, 4).map((act, index) => (
                  <div className="timeline-item" key={act._id}>
                    <div className="timeline-line">
                      <div className="timeline-dot" />
                      {index !== 3 && <div className="timeline-connector" />}
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-action">{act.action}</div>
                      <div className="timeline-detail">{act.details}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3>Project Task Backlog</h3>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Link to="/kanban" className="btn btn-secondary btn-sm">View Kanban</Link>
              <button onClick={() => setIsTaskModalOpen(true)} className="btn btn-primary btn-sm">
                <Plus size={14} /> Add Task
              </button>
            </div>
          </div>

          {tasks?.length === 0 ? (
            <EmptyState
              icon={CheckSquare}
              title="No Tasks Assigned"
              description="Keep task workloads distributed clearly across the student collaborators."
              actionLabel="Add Task"
              onAction={() => setIsTaskModalOpen(true)}
            />
          ) : (
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-input)', borderBottom: '1px solid var(--border-color)' }}>
                      <th style={{ padding: '0.85rem' }}>Task Title</th>
                      <th style={{ padding: '0.85rem' }}>Assignee</th>
                      <th style={{ padding: '0.85rem' }}>Status</th>
                      <th style={{ padding: '0.85rem' }}>Priority</th>
                      <th style={{ padding: '0.85rem' }}>Target Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.map((task) => (
                      <tr key={task._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem 0.85rem' }}>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{task.title}</div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{task.description}</span>
                        </td>
                        <td style={{ padding: '0.85rem' }}>{task.assignedTo?.name || 'Unassigned'}</td>
                        <td style={{ padding: '0.85rem' }}>
                          <span className={`badge badge-${task.status.toLowerCase().replace(' ', '-')}`}>{task.status}</span>
                        </td>
                        <td style={{ padding: '0.85rem' }}>
                          <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>{task.priority}</span>
                        </td>
                        <td style={{ padding: '0.85rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'issues' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3>Bug Tracker</h3>
            <button onClick={() => setIsIssueModalOpen(true)} className="btn btn-danger btn-sm">
              <Bug size={14} /> Report Bug
            </button>
          </div>

          {issues?.length === 0 ? (
            <EmptyState
              icon={Bug}
              title="No Bugs Reported"
              description="Keep project quality high. Report bugs/issues as soon as they are spotted."
              actionLabel="Report Bug"
              onAction={() => setIsIssueModalOpen(true)}
            />
          ) : (
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: 'var(--bg-input)', borderBottom: '1px solid var(--border-color)' }}>
                      <th style={{ padding: '0.85rem' }}>Issue Description</th>
                      <th style={{ padding: '0.85rem' }}>Severity</th>
                      <th style={{ padding: '0.85rem' }}>Status</th>
                      <th style={{ padding: '0.85rem' }}>Assigned To</th>
                      <th style={{ padding: '0.85rem' }}>Reporter</th>
                    </tr>
                  </thead>
                  <tbody>
                    {issues.map((issue) => (
                      <tr key={issue._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '1rem 0.85rem' }}>
                          <Link to="/issues" style={{ fontWeight: 600, fontSize: '0.9rem', color: 'inherit' }}>
                            {issue.title}
                          </Link>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                            {issue.description}
                          </div>
                        </td>
                        <td style={{ padding: '0.85rem' }}>
                          <span className={`badge ${getPriorityBadgeClass(issue.severity)}`}>{issue.severity}</span>
                        </td>
                        <td style={{ padding: '0.85rem' }}>
                          <span className={`badge badge-${issue.status.toLowerCase().replace(' ', '-')}`}>{issue.status}</span>
                        </td>
                        <td style={{ padding: '0.85rem' }}>{issue.assignedTo?.name || 'Unassigned'}</td>
                        <td style={{ padding: '0.85rem' }}>{issue.reporter?.name || 'Owner'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'collaborators' && (
        <div className="animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3>Team Collaborators</h3>
            <button onClick={() => setIsCollabModalOpen(true)} className="btn btn-secondary btn-sm">
              <UserPlus size={14} /> Invite Teammate
            </button>
          </div>

          <div className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Owner */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={project.owner?.avatar} alt="Owner" className="avatar avatar-lg" />
                <div style={{ flex: 1 }}>
                  <h4 style={{ margin: 0 }}>{project.owner?.name}</h4>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{project.owner?.email}</span>
                </div>
                <span className="badge badge-primary">Lead (Owner)</span>
              </div>

              {/* Collaborators */}
              {project.collaborators?.map((c) => (
                <div key={c._id || c.user?._id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                  <img src={c.user?.avatar} alt={c.user?.name} className="avatar avatar-lg" />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0 }}>{c.user?.name}</h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{c.user?.email}</span>
                  </div>
                  <span className="badge badge-secondary">{c.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="glass-card animate-fade-in">
          <h3 style={{ marginBottom: '1.5rem' }}>Audit Trail Feed</h3>
          <div className="timeline">
            {activities?.map((act, index) => (
              <div className="timeline-item" key={act._id}>
                <div className="timeline-line">
                  <div className="timeline-dot" />
                  {index !== activities.length - 1 && <div className="timeline-connector" />}
                </div>
                <div className="timeline-content">
                  <div className="timeline-action">{act.action}</div>
                  <div className="timeline-detail">{act.details}</div>
                  <div className="timeline-time">
                    {new Date(act.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="glass-card animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Update Project details</h3>
          <form onSubmit={handleUpdateProjectSettings}>
            <div className="form-group">
              <label className="form-label">Project Title</label>
              <input type="text" required value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="form-input" />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea required value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="form-textarea" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
              <div className="form-group">
                <label className="form-label">Status</label>
                <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)} className="form-select">
                  <option value="Planning">Planning</option>
                  <option value="Active">Active</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Completed">Completed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priority</label>
                <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)} className="form-select">
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
              <div className="form-group">
                <label className="form-label">Deadline</label>
                <input type="date" required value={editDeadline} onChange={(e) => setEditDeadline(e.target.value)} className="form-input" />
              </div>

              <div className="form-group">
                <label className="form-label">Repository URL</label>
                <input type="url" value={editRepo} onChange={(e) => setEditRepo(e.target.value)} className="form-input" />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '1rem 0' }}>
              <input type="checkbox" id="editPublic" checked={editPublic} onChange={(e) => setEditPublic(e.target.checked)} style={{ width: '16px', height: '16px' }} />
              <label htmlFor="editPublic" style={{ fontSize: '0.85rem' }}>Make project public on Showcase feed</label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
              <button type="button" onClick={() => setIsDeleteOpen(true)} className="btn btn-danger">
                <Trash2 size={16} /> Delete Workspace
              </button>
              <button type="submit" disabled={updatingProject} className="btn btn-primary">
                {updatingProject ? 'Saving details...' : 'Save Settings'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Invite Teammate Modal */}
      <Modal isOpen={isCollabModalOpen} onClose={() => setIsCollabModalOpen(false)} title="Invite Teammate">
        <form onSubmit={handleAddCollaborator}>
          <div className="form-group">
            <label className="form-label">Student Email Address</label>
            <input
              type="email"
              required
              value={collabEmail}
              onChange={(e) => setCollabEmail(e.target.value)}
              placeholder="e.g. name@cit.edu.in"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Collaborator Role</label>
            <select value={collabRole} onChange={(e) => setCollabRole(e.target.value)} className="form-select">
              <option value="developer">Developer</option>
              <option value="lead">Co-Lead</option>
              <option value="reviewer">Reviewer</option>
            </select>
          </div>

          <button type="submit" disabled={submittingCollab} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            {submittingCollab ? 'Inviting...' : 'Send Invite'}
          </button>
        </form>
      </Modal>

      {/* Task Creation Modal */}
      <Modal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} title="Add Workspace Task">
        <form onSubmit={handleCreateTask}>
          <div className="form-group">
            <label className="form-label">Task Title</label>
            <input type="text" required value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="e.g. Integrate auth tokens" className="form-input" />
          </div>

          <div className="form-group">
            <label className="form-label">Task Description</label>
            <textarea value={taskDesc} onChange={(e) => setTaskDesc(e.target.value)} placeholder="Scope details..." className="form-textarea" />
          </div>

          <div className="form-group">
            <label className="form-label">Assign To</label>
            <select value={taskAssignee} onChange={(e) => setTaskAssignee(e.target.value)} className="form-select">
              <option value="">Unassigned</option>
              {assignees.map((user) => (
                <option key={user?._id} value={user?._id}>{user?.name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)} className="form-select">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Deadline</label>
              <input type="date" value={taskDeadline} onChange={(e) => setTaskDeadline(e.target.value)} className="form-input" />
            </div>
          </div>

          <button type="submit" disabled={submittingTask} className="btn btn-primary" style={{ width: '100%', marginTop: '1.25rem' }}>
            {submittingTask ? 'Creating Task...' : 'Add Task'}
          </button>
        </form>
      </Modal>

      {/* Bug Report Modal */}
      <Modal isOpen={isIssueModalOpen} onClose={() => setIsIssueModalOpen(false)} title="Report New Bug / Issue">
        <form onSubmit={handleCreateIssue}>
          <div className="form-group">
            <label className="form-label">Issue Title</label>
            <input type="text" required value={issueTitle} onChange={(e) => setIssueTitle(e.target.value)} placeholder="e.g. JWT token expiration crash" className="form-input" />
          </div>

          <div className="form-group">
            <label className="form-label">Issue Description</label>
            <textarea required value={issueDesc} onChange={(e) => setIssueDesc(e.target.value)} placeholder="Explain the unexpected behaviour..." className="form-textarea" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
            <div className="form-group">
              <label className="form-label">Severity Level</label>
              <select value={issueSeverity} onChange={(e) => setIssueSeverity(e.target.value)} className="form-select">
                <option value="Low">Low (Trivial)</option>
                <option value="Medium">Medium (Normal)</option>
                <option value="High">High (Major)</option>
                <option value="Critical">Critical (Blocker)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Assign To</label>
              <select value={issueAssignee} onChange={(e) => setIssueAssignee(e.target.value)} className="form-select">
                <option value="">Assign to Developer...</option>
                {assignees.map((user) => (
                  <option key={user?._id} value={user?._id}>{user?.name}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" disabled={submittingIssue} className="btn btn-primary" style={{ width: '100%', marginTop: '1.25rem' }}>
            {submittingIssue ? 'Reporting Bug...' : 'Report Bug'}
          </button>
        </form>
      </Modal>

      {/* Confirm Delete Project Workspace Dialog */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteProject}
        loading={deletingProject}
        title="Delete Project Workspace?"
        message="This action will delete all tasks, issues, and activities. This action is irreversible."
        confirmText="Yes, delete workspace"
      />
    </div>
  );
}
