import React, { useState, useEffect } from 'react';
import api from '../services/api';
import StatCard from '../components/StatCard';
import { useNotifications } from '../context/NotificationContext';
import { ShieldAlert, Users, FolderKanban, Bug, CheckSquare, ShieldCheck } from 'lucide-react';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const { addToast } = useNotifications();

  const fetchAdminStats = async () => {
    try {
      const res = await api.get('/admin/stats');
      if (res.data.success) {
        setData(res.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const handleToggleRole = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'student' : 'admin';
    try {
      const res = await api.put(`/admin/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        addToast(`Updated user role to ${newRole}`, 'success');
        fetchAdminStats();
      }
    } catch (error) {
      addToast('Failed to update user role', 'danger');
    }
  };

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center' }}>Loading Admin Panel Metrics...</div>;

  const { stats, users, projects } = data || {};

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldAlert size={24} style={{ color: 'var(--danger)' }} />
          <span>System Administration Panel</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Lab Evaluator & Administrator controls for 22MDC55 Full Stack Lab.
        </p>
      </div>

      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        <StatCard title="Total Registered Users" value={stats?.totalUsers || 0} icon={Users} color="var(--primary)" />
        <StatCard title="Total Projects" value={stats?.totalProjects || 0} icon={FolderKanban} color="var(--secondary)" />
        <StatCard title="Active Sprints" value={stats?.activeProjects || 0} icon={CheckSquare} color="var(--success)" />
        <StatCard title="Total Lab Issues" value={stats?.totalIssues || 0} icon={Bug} color="var(--danger)" />
      </div>

      {/* User Management Table */}
      <div className="glass-card">
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>User Role Management</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-input)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.85rem 1rem' }}>User Name</th>
                <th style={{ padding: '0.85rem 1rem' }}>Email</th>
                <th style={{ padding: '0.85rem 1rem' }}>Role</th>
                <th style={{ padding: '0.85rem 1rem' }}>Institution</th>
                <th style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((u) => (
                <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 600 }}>{u.name}</td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)' }}>{u.email}</td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span className={`badge ${u.role === 'admin' ? 'badge-danger' : 'badge-info'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--text-muted)' }}>{u.institution || 'CIT'}</td>
                  <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => handleToggleRole(u._id, u.role)}
                      className="btn btn-secondary btn-sm"
                    >
                      Toggle to {u.role === 'admin' ? 'Student' : 'Admin'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
