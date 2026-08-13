import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Folder,
  Code2,
  Bug,
  BarChart2,
  Settings,
  Star,
  User,
  Plus,
  Terminal,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ onOpenNewProject }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My Projects', path: '/projects', icon: Folder },
    { label: 'Code Workspace', path: '/workspace', icon: Code2 },
    { label: 'Issues', path: '/issues', icon: Bug },
    { label: 'Analytics', path: '/productivity', icon: BarChart2 },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <div
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: '#3b82f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '1rem',
            fontFamily: 'var(--font-family-mono)',
          }}
        >
          D
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <h3 style={{ fontSize: '1rem', margin: 0, fontWeight: 800, letterSpacing: '-0.02em' }}>
              DevSpace AI
            </h3>
          </div>
          <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block' }}>
            Premium MERN Platform
          </span>
        </div>
      </div>

      {/* New Project Action Button */}
      <button onClick={onOpenNewProject} className="btn btn-new-project">
        <Plus size={16} />
        <span className="sidebar-text">New Project</span>
      </button>

      {/* Main Navigation Links */}
      <nav style={{ flex: 1 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span className="sidebar-text">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Meta */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.78rem',
            color: 'var(--text-secondary)',
            marginBottom: '0.75rem',
            fontFamily: 'var(--font-family-mono)',
            padding: '0 0.4rem',
          }}
        >
          <Star size={14} style={{ color: '#f59e0b' }} />
          <span className="sidebar-text">DevScore: {user?.productivityScore || 980}</span>
        </div>

        <NavLink
          to="/profile"
          className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          style={{ padding: '0.4rem 0.5rem' }}
        >
          <User size={18} />
          <span className="sidebar-text">Profile</span>
        </NavLink>
      </div>
    </aside>
  );
}
