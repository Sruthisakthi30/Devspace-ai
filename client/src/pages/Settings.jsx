import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotifications } from '../context/NotificationContext';
import { User, Shield, Moon, Sun, Bell, Settings as SettingsIcon, Save } from 'lucide-react';

export default function Settings() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useNotifications();
  const [activeTab, setActiveTab] = useState('general');

  // Preferences Local States
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSavePreferences = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      addToast('Developer preferences saved successfully!', 'success');
    }, 800);
  };

  return (
    <div className="animate-fade-in stagger-children">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Account & Workspace Settings</h1>
          <p>Configure theme preferences, automated alerts, and code editor customizations.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '1.5rem', alignItems: 'start' }} className="grid-2">
        {/* Left Side: Navigation Links */}
        <div className="glass-card" style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <button
            onClick={() => setActiveTab('general')}
            className={`sidebar-nav-item ${activeTab === 'general' ? 'active' : ''}`}
            style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}
          >
            <User size={18} />
            <span>Workspace Profile</span>
          </button>
          <button
            onClick={() => setActiveTab('theme')}
            className={`sidebar-nav-item ${activeTab === 'theme' ? 'active' : ''}`}
            style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}
          >
            <Moon size={18} />
            <span>Appearance & Theme</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`sidebar-nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
            style={{ width: '100%', border: 'none', background: 'none', cursor: 'pointer' }}
          >
            <Bell size={18} />
            <span>Notification Triggers</span>
          </button>
        </div>

        {/* Right Side: Tab Contents */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          {activeTab === 'general' && (
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Workspace Profile Info</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <img src={user?.avatar} alt="User Avatar" className="avatar avatar-lg" />
                  <div>
                    <h4 style={{ margin: 0 }}>{user?.name}</h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{user?.email}</span>
                  </div>
                </div>
                <div className="divider" />
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <p style={{ marginBottom: '0.5rem' }}>
                    <strong>Access Level:</strong> {user?.role === 'admin' ? 'CIT Lab Admin' : 'Student Account'}
                  </p>
                  <p style={{ marginBottom: '0.5rem' }}>
                    <strong>Institution:</strong> Coimbatore Institute of Technology
                  </p>
                  <p>
                    <strong>Registered At:</strong>{' '}
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'theme' && (
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Appearance & Theme</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                Customize the DevSpace interface visual settings. Dark mode is optimized for syntax highlights inside Monaco Code Workspace.
              </p>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  onClick={theme === 'light' ? toggleTheme : undefined}
                  className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ flex: 1, padding: '1.5rem 1rem', flexDirection: 'column', gap: '0.5rem' }}
                >
                  <Moon size={24} />
                  <span>Sleek Dark Mode</span>
                </button>
                <button
                  onClick={theme === 'dark' ? toggleTheme : undefined}
                  className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ flex: 1, padding: '1.5rem 1rem', flexDirection: 'column', gap: '0.5rem' }}
                >
                  <Sun size={24} />
                  <span>Clean Light Mode</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Notification Preferences</h3>
              <form onSubmit={handleSavePreferences}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', margin: 0 }}>System Email Alerts</h4>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0' }}>
                        Get emails for new project invitations and reported bugs.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailAlerts}
                      onChange={(e) => setEmailAlerts(e.target.checked)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifybox: 'space-between', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', margin: 0 }}>Push Notification Drops</h4>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0' }}>
                        Get instant toasts for task status updates.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={pushAlerts}
                      onChange={(e) => setPushAlerts(e.target.checked)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', margin: 0 }}>Weekly DevScore Reports</h4>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.15rem 0 0' }}>
                        Receive weekly summaries of productivity index trends.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={weeklyReport}
                      onChange={(e) => setWeeklyReport(e.target.checked)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                  </div>
                </div>

                <div className="divider" style={{ margin: '1.5rem 0' }} />

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" disabled={saving} className="btn btn-primary" style={{ minWidth: '160px' }}>
                    <Save size={16} />
                    <span>{saving ? 'Saving...' : 'Save Settings'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
