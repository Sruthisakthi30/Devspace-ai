import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { useNotifications } from '../context/NotificationContext';
import { Plus, CheckSquare, Clock, User, AlertCircle, ArrowRightLeft, Calendar, Tag } from 'lucide-react';

export default function KanbanView() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('All');
  const [loading, setLoading] = useState(true);

  // New Task Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [deadline, setDeadline] = useState('');
  const [labels, setLabels] = useState('Feature');
  const [assignedTo, setAssignedTo] = useState('');

  const { addToast } = useNotifications();

  const fetchData = async () => {
    try {
      const [taskRes, projRes] = await Promise.all([
        api.get(`/tasks${selectedProject !== 'All' ? `?projectId=${selectedProject}` : ''}`),
        api.get('/projects'),
      ]);

      if (taskRes.data.success) setTasks(taskRes.data.tasks);
      if (projRes.data.success) {
        setProjects(projRes.data.projects);
        if (!projectId && projRes.data.projects.length > 0) {
          setProjectId(projRes.data.projects[0]._id);
        }
      }
    } catch (error) {
      console.error(error);
      addToast('Failed to fetch task list', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedProject]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const res = await api.put(`/tasks/${taskId}`, { status: newStatus });
      if (res.data.success) {
        addToast(`Task moved to ${newStatus}`, 'info');
        setTasks((prev) => prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t)));
      }
    } catch (error) {
      addToast('Failed to update task status', 'danger');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!projectId) {
      addToast('Please select or create a project first.', 'warning');
      return;
    }

    try {
      const res = await api.post('/tasks', {
        title,
        description,
        project: projectId,
        priority,
        deadline,
        labels: labels.split(',').map((l) => l.trim()),
        assignedTo: assignedTo || undefined,
      });

      if (res.data.success) {
        addToast('Task added to Kanban board!', 'success');
        setIsModalOpen(false);
        setTitle('');
        setDescription('');
        setLabels('Feature');
        setDeadline('');
        setAssignedTo('');
        fetchData();
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to create task', 'danger');
    }
  };

  const getPriorityBadgeClass = (pr) => {
    if (pr === 'Critical') return 'badge-critical';
    if (pr === 'High') return 'badge-danger';
    if (pr === 'Medium') return 'badge-warning';
    return 'badge-info';
  };

  const columns = ['Todo', 'In Progress', 'Review', 'Completed'];

  // Potential assignees list aggregated from projects
  const activeProj = projects.find((p) => p._id === projectId);
  const potentialAssignees = activeProj
    ? [activeProj.owner, ...(activeProj.collaborators?.map((c) => c.user) || [])].filter(Boolean)
    : [];

  return (
    <div className="animate-fade-in stagger-children">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Kanban Task Board</h1>
          <p>Task status transitions and priority queues for agile student squads.</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="form-select"
            style={{ width: '200px' }}
          >
            <option value="All">All Projects Workspace</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title}
              </option>
            ))}
          </select>

          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
            <Plus size={18} />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader type="card" count={3} />
      ) : (
        <div className="kanban-board">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col);
            return (
              <div key={col} className="kanban-column">
                <div className="kanban-column-header">
                  <h4 style={{ fontSize: '1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>{col}</span>
                    <span className="kanban-column-count">{colTasks.length}</span>
                  </h4>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', flex: 1 }}>
                  {colTasks.length === 0 ? (
                    <div
                      style={{
                        textAlign: 'center',
                        padding: '3rem 1rem',
                        border: '2px dashed var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--text-muted)',
                        fontSize: '0.8rem',
                        marginTop: '0.5rem',
                      }}
                    >
                      No tasks in {col}
                    </div>
                  ) : (
                    colTasks.map((t) => (
                      <div key={t._id} className="kanban-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.25rem' }}>
                          <span className={`badge ${getPriorityBadgeClass(t.priority)}`} style={{ fontSize: '0.65rem' }}>
                            {t.priority}
                          </span>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {t.project?.title || 'General'}
                          </span>
                        </div>

                        <h4 style={{ fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: 600 }}>{t.title}</h4>
                        {t.description && (
                          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: '1.5' }}>
                            {t.description}
                          </p>
                        )}

                        {/* Labels */}
                        {t.labels && t.labels.length > 0 && (
                          <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                            {t.labels.map((l, i) => (
                              <span key={i} className="chip chip-neutral" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                                {l}
                              </span>
                            ))}
                          </div>
                        )}

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            borderTop: '1px solid var(--border-color)',
                            paddingTop: '0.6rem',
                            marginTop: '0.5rem',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem' }}>
                            <img
                              src={t.assignedTo?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'}
                              alt=""
                              className="avatar avatar-sm"
                            />
                            <span style={{ color: 'var(--text-secondary)' }}>{t.assignedTo?.name || 'Unassigned'}</span>
                          </div>

                          <select
                            value={t.status}
                            onChange={(e) => handleStatusChange(t._id, e.target.value)}
                            className="form-select"
                            style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem', width: 'auto', height: '26px' }}
                          >
                            {columns.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Task Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Task">
        <form onSubmit={handleCreateTask}>
          <div className="form-group">
            <label className="form-label">Task Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Build Auth Middleware"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Task Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add task acceptance criteria..."
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
            <div className="form-group">
              <label className="form-label">Target Project Workspace</label>
              <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="form-select">
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="form-select">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
            <div className="form-group">
              <label className="form-label">Assignee</label>
              <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} className="form-select">
                <option value="">Select teammate...</option>
                {potentialAssignees.map((user) => (
                  <option key={user?._id} value={user?._id}>
                    {user?.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Labels (comma separated)</label>
              <input
                type="text"
                value={labels}
                onChange={(e) => setLabels(e.target.value)}
                placeholder="Backend, Bug, UI"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Target Deadline</label>
            <input
              type="date"
              required
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="modal-footer" style={{ padding: '1rem 0 0', margin: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Task to Board
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
