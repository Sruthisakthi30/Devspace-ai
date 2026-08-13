import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Modal from '../components/Modal';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { useNotifications } from '../context/NotificationContext';
import {
  Bug,
  Plus,
  MessageSquare,
  AlertOctagon,
  CheckCircle2,
  User,
  Search,
  Filter,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

export default function IssueTracker() {
  const [issues, setIssues] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // New Issue Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [severity, setSeverity] = useState('Medium');
  const [submitting, setSubmitting] = useState(false);

  // Comment Modal State
  const [activeIssue, setActiveIssue] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [postingComment, setPostingComment] = useState(false);

  const { addToast } = useNotifications();

  const fetchIssues = async () => {
    try {
      const [issueRes, projRes] = await Promise.all([
        api.get(
          `/issues?projectId=${
            selectedProject !== 'All' ? selectedProject : ''
          }&severity=${severityFilter}&status=${statusFilter}`
        ),
        api.get('/projects'),
      ]);

      if (issueRes.data.success) {
        setIssues(issueRes.data.issues);
      }
      if (projRes.data.success) {
        setProjects(projRes.data.projects);
        if (!projectId && projRes.data.projects.length > 0) {
          setProjectId(projRes.data.projects[0]._id);
        }
      }
    } catch (error) {
      console.error(error);
      addToast('Failed to fetch reported issues', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, [selectedProject, severityFilter, statusFilter]);

  const handleCreateIssue = async (e) => {
    e.preventDefault();
    if (!title || !description || !projectId) {
      return addToast('Please fill out all required fields', 'warning');
    }
    setSubmitting(true);
    try {
      const res = await api.post('/issues', {
        title,
        description,
        project: projectId,
        severity,
      });

      if (res.data.success) {
        addToast('Issue / bug reported successfully!', 'success');
        setIsModalOpen(false);
        setTitle('');
        setDescription('');
        fetchIssues();
      }
    } catch (error) {
      addToast('Failed to report issue', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || !activeIssue) return;
    setPostingComment(true);
    try {
      const res = await api.post(`/issues/${activeIssue._id}/comments`, {
        content: commentText,
      });

      if (res.data.success) {
        setActiveIssue(res.data.issue);
        setCommentText('');
        fetchIssues();
      }
    } catch (error) {
      addToast('Failed to post comment', 'danger');
    } finally {
      setPostingComment(false);
    }
  };

  const handleStatusChange = async (issueId, newStatus) => {
    try {
      const res = await api.put(`/issues/${issueId}`, { status: newStatus });
      if (res.data.success) {
        addToast(`Issue status marked as ${newStatus}`, 'success');
        fetchIssues();
      }
    } catch (error) {
      addToast('Failed to update status', 'danger');
    }
  };

  const filteredIssues = issues.filter(
    (i) =>
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.description.toLowerCase().includes(search.toLowerCase())
  );

  const getSeverityBadgeClass = (sev) => {
    if (sev === 'Critical') return 'badge-critical';
    if (sev === 'High') return 'badge-danger';
    if (sev === 'Medium') return 'badge-warning';
    return 'badge-info';
  };

  return (
    <div className="animate-fade-in stagger-children">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Issue & Bug Tracker</h1>
          <p>Severity-ranked issue logging, assignments, and conversation threads.</p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn btn-danger">
          <Plus size={18} />
          <span>Report New Bug</span>
        </button>
      </div>

      {/* Filters bar */}
      <div className="glass-card" style={{ marginBottom: '2rem', padding: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div className="input-with-icon" style={{ flex: 1, minWidth: '240px' }}>
          <Search size={16} className="input-icon" />
          <input
            type="text"
            placeholder="Search issues title or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
          />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <Filter size={16} style={{ color: 'var(--text-muted)' }} />
          <select value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)} className="form-select" style={{ width: '180px' }}>
            <option value="All">All Projects</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title}
              </option>
            ))}
          </select>

          <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} className="form-select" style={{ width: '140px' }}>
            <option value="All">All Severities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="form-select" style={{ width: '140px' }}>
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Issues Table list */}
      {loading ? (
        <SkeletonLoader type="table" count={5} />
      ) : filteredIssues.length === 0 ? (
        <EmptyState
          icon={Bug}
          title="No Issues Logged"
          description="Keep code workspaces clean. Report any errors, bugs or logical issues immediately."
          actionLabel="Report Bug"
          onAction={() => setIsModalOpen(true)}
        />
      ) : (
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: 'var(--bg-input)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Issue Details</th>
                  <th style={{ padding: '1rem' }}>Severity</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}>Assignee</th>
                  <th style={{ padding: '1rem' }}>Comments</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredIssues.map((i) => (
                  <tr key={i._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1.25rem 1rem' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{i.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                        {i.description}
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge ${getSeverityBadgeClass(i.severity)}`}>{i.severity}</span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <select
                        value={i.status}
                        onChange={(e) => handleStatusChange(i._id, e.target.value)}
                        className="form-select"
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', width: 'auto', height: '30px' }}
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <img
                          src={i.assignedTo?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'}
                          alt=""
                          className="avatar avatar-sm"
                        />
                        <span>{i.assignedTo?.name || 'Unassigned'}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <button
                        onClick={() => setActiveIssue(i)}
                        className="btn btn-secondary btn-sm"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', height: '30px' }}
                      >
                        <MessageSquare size={14} />
                        <span>{i.comments?.length || 0}</span>
                      </button>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <button onClick={() => setActiveIssue(i)} className="btn btn-outline btn-sm">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* New Issue Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Report New Project Bug">
        <form onSubmit={handleCreateIssue}>
          <div className="form-group">
            <label className="form-label">Issue Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Incomplete route validation on user profiles"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description & Reproduction Steps</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide clean instructions to reproduce..."
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
            <div className="form-group">
              <label className="form-label">Target Project</label>
              <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="form-select">
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Severity Level</label>
              <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="form-select">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="modal-footer" style={{ padding: '1rem 0 0', margin: 0, border: 'none' }}>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="btn btn-secondary"
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-danger" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Report Bug'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Issue details and Comments thread modal */}
      <Modal isOpen={!!activeIssue} onClose={() => setActiveIssue(null)} title={activeIssue?.title || 'Issue Thread'}>
        {activeIssue && (
          <div>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <span className={`badge ${getSeverityBadgeClass(activeIssue.severity)}`}>
                  {activeIssue.severity} Severity
                </span>
                <span className="badge badge-info">{activeIssue.status}</span>
              </div>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-input)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-sm)',
                  lineHeight: '1.6',
                }}
              >
                {activeIssue.description}
              </p>
            </div>

            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <MessageSquare size={16} />
              <span>Discussion Thread</span>
            </h4>

            <div
              style={{
                maxHeight: '220px',
                overflowY: 'auto',
                marginBottom: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                paddingRight: '0.25rem',
              }}
            >
              {activeIssue.comments?.length === 0 ? (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
                  No comments posted. Start the conversation below.
                </p>
              ) : (
                activeIssue.comments?.map((c, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '0.75rem',
                      background: 'var(--bg-input)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <strong style={{ fontSize: '0.82rem', color: 'var(--primary)' }}>
                        {c.user?.name || 'Developer'}
                      </strong>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                        {new Date(c.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.82rem', margin: 0, color: 'var(--text-primary)' }}>{c.content}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Suggest a bug fix or update progress..."
                className="form-input"
                required
              />
              <button type="submit" disabled={postingComment} className="btn btn-primary">
                {postingComment ? 'Posting...' : 'Send'}
              </button>
            </form>
          </div>
        )}
      </Modal>
    </div>
  );
}
