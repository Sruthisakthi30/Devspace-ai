import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { useNotifications } from '../context/NotificationContext';
import { User, Mail, GitBranch, Globe, Award, Zap, Save, GraduationCap } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { addToast } = useNotifications();

  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [githubUrl, setGithubUrl] = useState(user?.githubUrl || '');
  const [linkedinUrl, setLinkedinUrl] = useState(user?.linkedinUrl || '');
  const [submitting, setSubmitting] = useState(false);
  const [projectsCount, setProjectsCount] = useState(0);

  useEffect(() => {
    const fetchProfileMeta = async () => {
      try {
        const res = await api.get('/projects');
        if (res.data.success) {
          setProjectsCount(res.data.projects.length);
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchProfileMeta();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await updateProfile({ name, bio, avatar, githubUrl, linkedinUrl });
      if (res.success) {
        addToast('Developer profile updated successfully!', 'success');
      }
    } catch (error) {
      addToast('Failed to update profile details', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in stagger-children">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Developer Portfolio Profile</h1>
          <p>Academic registration, active MERN skills index, and project contributions summary.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem', alignItems: 'start' }} className="grid-2">
        {/* Left Column: Summary Info Portfolio */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.25rem' }}>
              <img
                src={
                  avatar ||
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'
                }
                alt="User avatar"
                className="avatar avatar-2xl animate-pop"
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '6px',
                  right: '6px',
                  background: 'var(--success)',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: '3px solid var(--bg-card)',
                }}
                title="Online"
              />
            </div>

            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>{name || user?.name}</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>{user?.email}</p>

            <span className="badge badge-primary" style={{ marginBottom: '1.5rem' }}>
              {user?.role === 'admin' ? 'Lab Administrator' : 'Student Developer'}
            </span>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', textAlign: 'left', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <GraduationCap size={16} style={{ color: 'var(--primary)' }} />
                <span>{user?.institution || 'CIT Coimbatore'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <Globe size={16} style={{ color: 'var(--accent)' }} />
                <span>{user?.department || 'Computing Sciences'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={16} style={{ color: 'var(--success)' }} />
                <span>
                  Productivity: <strong style={{ color: 'var(--success)' }}>{user?.productivityScore || 85}%</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Quick stats counter */}
          <div className="glass-card grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{projectsCount}</div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Workspaces</span>
            </div>
            <div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>
                {user?.skills?.length || 0}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mapped Skills</span>
            </div>
          </div>
        </div>

        {/* Right Column: Update Forms Details */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            Portfolio Personalization Settings
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Developer Professional Bio</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Talk about your coding preferences, frameowrks or CIT course evaluation tasks..."
                className="form-textarea"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Avatar Profile Picture URL</label>
              <input
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="form-input"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="grid-2">
              <div className="form-group">
                <label className="form-label">GitHub Account</label>
                <div className="input-with-icon">
                  <GitBranch size={16} className="input-icon" />
                  <input
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/username"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">LinkedIn Account</label>
                <div className="input-with-icon">
                  <Globe size={16} className="input-icon" />
                  <input
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" disabled={submitting} className="btn btn-primary" style={{ minWidth: '180px' }}>
                <Save size={18} />
                <span>{submitting ? 'Updating Profile...' : 'Save Portfolio'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
