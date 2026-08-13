import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SkeletonLoader from '../components/SkeletonLoader';
import { useNotifications } from '../context/NotificationContext';
import { Code, Plus, Cpu, BarChart2, Check } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from 'recharts';

export default function SkillAnalytics() {
  const [skills, setSkills] = useState([]);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(80);
  const [loading, setLoading] = useState(true);

  const { addToast } = useNotifications();

  const fetchSkills = async () => {
    try {
      const res = await api.get('/analytics/skills');
      if (res.data.success) {
        setSkills(res.data.skills);
      }
    } catch (error) {
      console.error(error);
      addToast('Failed to load technology skill profile', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    // Check if skill already exists
    const exists = skills.some((s) => s.name.toLowerCase() === newSkillName.trim().toLowerCase());
    if (exists) {
      return addToast('Skill already exists in your profile', 'warning');
    }

    const updated = [...skills, { name: newSkillName.trim(), level: Number(newSkillLevel) }];
    try {
      const res = await api.put('/auth/profile', { skills: updated });
      if (res.data.success) {
        addToast(`Added skill ${newSkillName} to developer profile!`, 'success');
        setSkills(updated);
        setNewSkillName('');
        setNewSkillLevel(80);
      }
    } catch (error) {
      addToast('Failed to update skill profile', 'danger');
    }
  };

  const handleRemoveSkill = async (skillName) => {
    const updated = skills.filter((s) => s.name !== skillName);
    try {
      const res = await api.put('/auth/profile', { skills: updated });
      if (res.data.success) {
        addToast(`Removed ${skillName} from your profile`, 'info');
        setSkills(updated);
      }
    } catch (error) {
      addToast('Failed to remove skill', 'danger');
    }
  };

  const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="animate-fade-in stagger-children">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Tech Stack & Skill Analytics</h1>
          <p>Visual map of programming languages and frameowrks tracked across project work.</p>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader type="table" count={5} />
      ) : (
        <div className="grid-2" style={{ marginBottom: '2rem' }}>
          {/* Recharts Bar Chart */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BarChart2 size={18} style={{ color: 'var(--primary)' }} />
              <span>Tech Proficiency Breakdown (%)</span>
            </h3>
            <div style={{ width: '100%', height: 300 }}>
              {skills.length > 0 ? (
                <ResponsiveContainer>
                  <BarChart data={skills} layout="vertical">
                    <XAxis type="number" domain={[0, 100]} stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                    <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={11} width={90} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                    <Bar dataKey="level" radius={[0, 4, 4, 0]}>
                      {skills.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                  Add your first technology to view progression metrics.
                </div>
              )}
            </div>
          </div>

          {/* Add Skill Form & Skill Cards */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Plus size={18} style={{ color: 'var(--success)' }} />
              <span>Add Technology Skill</span>
            </h3>

            <form onSubmit={handleAddSkill} style={{ marginBottom: '2rem' }}>
              <div className="form-group">
                <label className="form-label">Technology Name</label>
                <input
                  type="text"
                  required
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="e.g. Docker, TypeScript, Go"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Proficiency Level ({newSkillLevel}%)</label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--primary)' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Save Skill Profile
              </button>
            </form>

            {/* Skill List Progress Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04rem' }}>
                Your Skills
              </h4>
              {skills.map((s, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    <span style={{ fontWeight: 600 }}>{s.name}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{s.level}%</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(s.name)}
                        style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.72rem' }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${s.level}%`, backgroundColor: COLORS[idx % COLORS.length] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
