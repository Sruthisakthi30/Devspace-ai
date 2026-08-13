import React, { useState, useEffect } from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import CommandPalette from './CommandPalette';

export default function Navbar() {
  const { user } = useAuth();
  const [showCommandPalette, setShowCommandPalette] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="top-nav">
        {/* Search Bar */}
        <div
          onClick={() => setShowCommandPalette(true)}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
          }}
        >
          <Search
            size={15}
            style={{
              position: 'absolute',
              left: '10px',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="text"
            readOnly
            placeholder="Search commands, projects..."
            className="form-input"
            style={{
              paddingLeft: '32px',
              paddingRight: '45px',
              height: '34px',
              width: '260px',
              fontSize: '0.8rem',
              background: 'var(--bg-card)',
              cursor: 'pointer',
            }}
          />
          <span
            style={{
              position: 'absolute',
              right: '8px',
              background: 'var(--bg-input)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              padding: '0.05rem 0.3rem',
              fontSize: '0.68rem',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-family-mono)',
            }}
          >
            ⌘K
          </span>
        </div>

        {/* Right Menu Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <a href="#docs" style={{ color: 'var(--text-secondary)' }}>Docs</a>
            <a href="#feedback" style={{ color: 'var(--text-secondary)' }}>Feedback</a>
            <a href="#support" style={{ color: 'var(--text-secondary)' }}>Support</a>
          </div>

          <div style={{ height: '16px', width: '1px', background: 'var(--border-color)' }} />

          <button className="btn btn-ghost btn-icon-sm" style={{ color: 'var(--text-secondary)' }}>
            <Bell size={17} />
          </button>

          <button className="btn btn-ghost btn-icon-sm" style={{ color: 'var(--text-secondary)' }}>
            <HelpCircle size={17} />
          </button>

          <button className="btn btn-deploy">Deploy</button>

          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80'}
            alt="User avatar"
            className="avatar avatar-md"
            style={{ cursor: 'pointer' }}
            onClick={() => window.location.assign('/profile')}
          />
        </div>
      </header>

      <CommandPalette isOpen={showCommandPalette} onClose={() => setShowCommandPalette(false)} />
    </>
  );
}
