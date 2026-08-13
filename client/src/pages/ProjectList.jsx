import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Modal from '../components/Modal';
import { useNotifications } from '../context/NotificationContext';
import {
  Plus,
  Search,
  ChevronDown,
  LayoutGrid,
  List,
  Layers,
  Database,
  Globe,
  SlidersHorizontal,
} from 'lucide-react';

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isGridView, setIsGridView] = useState(true);

  // Filters & Search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  // Create Project Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [deadline, setDeadline] = useState('');
  const [tags, setTags] = useState('Node.js, Express');
  const [submitting, setSubmitting] = useState(false);

  const { addToast } = useNotifications();

  const fetchProjects = async () => {
    try {
      const res = await api.get(
        `/projects?search=${search}&status=${statusFilter}&priority=${priorityFilter}`
      );
      if (res.data.success) {
        setProjects(res.data.projects);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [search, statusFilter, priorityFilter]);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post('/projects', {
        title,
        description,
        priority,
        deadline,
        tags: tags.split(',').map((t) => t.trim()),
      });

      if (res.data.success) {
        addToast('Project created successfully!', 'success');
        setIsModalOpen(false);
        setTitle('');
        setDescription('');
        fetchProjects();
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to create project', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  // Static fallback list matching Image 5 if DB is fresh
  const displayProjects = projects.length > 0 ? projects : [
    {
      _id: '1',
      title: 'Nexus API Gateway',
      description: 'Core routing engine and auth middleware for microservices architecture.',
      status: 'ACTIVE',
      progress: 85,
      tags: ['Node.js', 'Express', 'Redis'],
      icon: Layers,
    },
    {
      _id: '2',
      title: 'Customer Data Platform',
      description: 'Migration of legacy CRM data to new highly available cluster.',
      status: 'DELAYED',
      progress: 42,
      tags: ['PostgreSQL', 'Prisma', 'AWS'],
      icon: Database,
    },
    {
      _id: '3',
      title: 'Marketing Site V3',
      description: 'Complete rewrite of the public facing marketing site using modern frameworks.',
      status: 'PLANNING',
      progress: 10,
      tags: ['Next.js', 'Tailwind', 'Framer Motion'],
      icon: Globe,
    },
  ];

  const getStatusBadge = (status) => {
    const s = (status || 'ACTIVE').toUpperCase();
    if (s === 'ACTIVE') return <span className="badge badge-active">● ACTIVE</span>;
    if (s === 'DELAYED' || s === 'ON HOLD') return <span className="badge badge-delayed">● DELAYED</span>;
    return <span className="badge badge-planning">● PLANNING</span>;
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Banner (Exact Image 5) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem', letterSpacing: '-0.03em' }}>My Projects</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Manage and monitor your active development workspaces.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn btn-deploy" style={{ padding: '0.65rem 1.25rem', fontSize: '0.85rem' }}>
          <Plus size={16} />
          <span>Create Project</span>
        </button>
      </div>

      {/* Filter and Search Bar (Exact Image 5) */}
      <div
        className="glass-card"
        style={{
          padding: '0.85rem 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: '1rem', flex: 1, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Search Box */}
          <div style={{ position: 'relative', minWidth: '240px', flex: 1 }}>
            <Search size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Filter projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '32px', height: '36px', fontSize: '0.82rem' }}
            />
          </div>

          <div style={{ width: '1px', height: '24px', background: 'var(--border-color)' }} />

          {/* Dropdowns */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-select"
              style={{ width: '110px', height: '36px', fontSize: '0.8rem', padding: '0 0.5rem' }}
            >
              <option value="All">Status ▾</option>
              <option value="Active">Active</option>
              <option value="Planning">Planning</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="form-select"
              style={{ width: '110px', height: '36px', fontSize: '0.8rem', padding: '0 0.5rem' }}
            >
              <option value="All">Priority ▾</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <select className="form-select" style={{ width: '125px', height: '36px', fontSize: '0.8rem', padding: '0 0.5rem' }}>
              <option>Tech Stack ▾</option>
              <option>Node.js</option>
              <option>React</option>
              <option>PostgreSQL</option>
            </select>
          </div>
        </div>

        {/* View Toggle Icons */}
        <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--bg-input)', padding: '0.2rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
          <button
            onClick={() => setIsGridView(true)}
            style={{
              background: isGridView ? 'var(--bg-card)' : 'none',
              border: 'none',
              color: isGridView ? 'var(--text-primary)' : 'var(--text-muted)',
              padding: '0.3rem 0.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            onClick={() => setIsGridView(false)}
            style={{
              background: !isGridView ? 'var(--bg-card)' : 'none',
              border: 'none',
              color: !isGridView ? 'var(--text-primary)' : 'var(--text-muted)',
              padding: '0.3rem 0.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <List size={15} />
          </button>
        </div>
      </div>

      {/* Projects Grid Cards (Exact Image 5 Cards) */}
      <div className="grid-3">
        {displayProjects.map((p) => {
          const CardIcon = p.icon || Layers;
          return (
            <Link
              key={p._id}
              to={`/projects/${p._id}`}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '230px',
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <div>
                {/* Card Top: Icon & Status Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'var(--bg-input)',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <CardIcon size={18} />
                  </div>

                  {getStatusBadge(p.status)}
                </div>

                {/* Title & Description */}
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', fontWeight: 700 }}>{p.title}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1.25rem' }}>
                  {p.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                  {p.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      style={{
                        padding: '0.2rem 0.5rem',
                        background: 'var(--bg-input)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        fontSize: '0.72rem',
                        color: 'var(--text-secondary)',
                        fontFamily: 'var(--font-family-mono)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Bottom: Progress & Team */}
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ flex: 1, paddingRight: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.3rem', fontFamily: 'var(--font-family-mono)' }}>
                    <span>{p.progress < 20 ? 'Setup' : 'Sprint Progress'}</span>
                    <span>{p.progress || 85}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${p.progress || 85}%`,
                        background: p.status === 'DELAYED' ? '#f59e0b' : p.status === 'PLANNING' ? '#94a3b8' : '#818cf8',
                      }}
                    />
                  </div>
                </div>

                <div className="avatar-group">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80" alt="" className="avatar avatar-sm" />
                  <span className="avatar-more">+2</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Create Project Modal */}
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
              <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="form-input" />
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
