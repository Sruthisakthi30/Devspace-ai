import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import Modal from '../components/Modal';
import api from '../services/api';
import { useNotifications } from '../context/NotificationContext';

export default function DashboardLayout() {
  const navigate = useNavigate();
  const { addToast } = useNotifications();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Project Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [deadline, setDeadline] = useState('');
  const [tags, setTags] = useState('Node.js, React');
  const [submitting, setSubmitting] = useState(false);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!title || !description) return addToast('Please enter title and description', 'warning');
    setSubmitting(true);
    try {
      const res = await api.post('/projects', {
        title,
        description,
        priority,
        deadline: deadline || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        tags: tags.split(',').map((t) => t.trim()),
      });
      if (res.data.success) {
        addToast('New workspace project created!', 'success');
        setIsModalOpen(false);
        setTitle('');
        setDescription('');
        navigate('/projects');
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to create project', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar onOpenNewProject={() => setIsModalOpen(true)} />
      <div className="main-wrapper">
        <Navbar />
        <main className="content-body">
          <Outlet />
        </main>
      </div>
      <Toast />

      {/* Global New Project Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Development Workspace">
        <form onSubmit={handleCreateProject}>
          <div className="form-group">
            <label className="form-label">Project Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Nexus API Gateway"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              required
              placeholder="Core routing engine and auth middleware..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="form-select">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Deadline Target</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Tech Stack Tags (comma-separated)</label>
            <input
              type="text"
              placeholder="Node.js, Express, Redis"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="form-input"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '1.25rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting ? 'Creating...' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
