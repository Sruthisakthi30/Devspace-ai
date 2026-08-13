import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Bug,
  BrainCircuit,
  Code2,
  TrendingUp,
  Award,
  Globe,
  Settings,
  User,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  const commands = [
    { label: 'Dashboard Overview', path: '/dashboard', icon: LayoutDashboard, category: 'Navigation' },
    { label: 'My Projects', path: '/projects', icon: FolderKanban, category: 'Navigation' },
    { label: 'Tasks & Kanban', path: '/kanban', icon: CheckSquare, category: 'Navigation' },
    { label: 'Issue Tracker', path: '/issues', icon: Bug, category: 'Navigation' },
    { label: 'AI Code Review', path: '/ai-review', icon: BrainCircuit, category: 'AI Tools' },
    { label: 'Code Workspace (IDE)', path: '/workspace', icon: Code2, category: 'Developer Tools' },
    { label: 'Productivity Analytics', path: '/productivity', icon: TrendingUp, category: 'Analytics' },
    { label: 'Skill Analytics', path: '/skills', icon: TrendingUp, category: 'Analytics' },
    { label: 'Achievements & Badges', path: '/achievements', icon: Award, category: 'Gamification' },
    { label: 'Project Recommendations', path: '/recommendations', icon: Sparkles, category: 'AI Tools' },
    { label: 'Public Showcase', path: '/showcase', icon: Globe, category: 'Community' },
    { label: 'Developer Profile', path: '/profile', icon: User, category: 'Account' },
    { label: 'Account Settings', path: '/settings', icon: Settings, category: 'Account' },
  ];

  const filtered = commands.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="command-palette-overlay" onClick={onClose}>
      <div className="command-palette" onClick={(e) => e.stopPropagation()}>
        <div className="command-palette-input-wrap">
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="command-palette-input"
            placeholder="Type a command or search workspace..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <kbd
            style={{
              background: 'var(--bg-input)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              padding: '0.15rem 0.4rem',
              fontSize: '0.7rem',
              color: 'var(--text-muted)',
            }}
          >
            ESC
          </kbd>
        </div>

        <div className="command-palette-results">
          {filtered.length === 0 ? (
            <div className="command-palette-empty">No matching commands or pages found.</div>
          ) : (
            filtered.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.path}
                  className="command-palette-item"
                  onClick={() => handleSelect(item.path)}
                >
                  <div className="command-palette-item-icon">
                    <Icon size={16} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{item.label}</div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {item.category}
                    </span>
                  </div>
                  <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                </div>
              );
            })
          )}
        </div>

        <div className="command-palette-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to navigate
          </span>
          <span>
            <kbd>↵</kbd> to select
          </span>
          <span>
            <kbd>esc</kbd> to dismiss
          </span>
        </div>
      </div>
    </div>
  );
}
