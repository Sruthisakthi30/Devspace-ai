import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  Folder,
  Bug,
  CheckCircle,
  TrendingUp,
  Award,
  Users,
  Rocket,
  ArrowUpRight,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('1W');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/analytics/dashboard');
        if (res.data.success) {
          setData(res.data);
        }
      } catch (error) {
        console.error('Failed to load dashboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const { stats, charts, recentActivity } = data || {};

  // Mock bar activity data matching Image 4
  const activityData = [
    { name: 'Mon', commits: 25 },
    { name: 'Tue', commits: 45 },
    { name: 'Wed', commits: 32 },
    { name: 'Thu', commits: 78 },
    { name: 'Fri', commits: 52 },
    { name: 'Sat', commits: 38 },
    { name: 'Sun', commits: 64 },
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top Welcome Title */}
      <div>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem', letterSpacing: '-0.03em' }}>
          Good morning, {user?.name || 'Alex'} 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Here's what's happening in your workspace today.
        </p>
      </div>

      {/* 4 Top Stat Cards (Exact Image 4) */}
      <div className="grid-4">
        {/* Stat 1: DevScore */}
        <div className="stat-card-v2">
          <div className="stat-card-v2-header">
            <span>DEVSCORE</span>
            <span
              className="badge"
              style={{
                background: 'rgba(16, 185, 129, 0.15)',
                color: '#10b981',
                border: 'none',
                fontSize: '0.65rem',
              }}
            >
              ● Excellent
            </span>
          </div>
          <div className="stat-card-v2-body">
            <span className="stat-card-v2-value">{stats?.productivityScore || 847}</span>
            <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 600 }}>↗+12</span>
          </div>
        </div>

        {/* Stat 2: Active Projects */}
        <div className="stat-card-v2">
          <div className="stat-card-v2-header">
            <span>ACTIVE PROJECTS</span>
            <Folder size={18} style={{ color: 'var(--text-muted)' }} />
          </div>
          <div className="stat-card-v2-body">
            <span className="stat-card-v2-value">{stats?.totalProjects || 14}</span>
          </div>
        </div>

        {/* Stat 3: Open Issues */}
        <div className="stat-card-v2">
          <div className="stat-card-v2-header">
            <span>OPEN ISSUES</span>
            <Bug size={18} style={{ color: 'var(--text-muted)' }} />
          </div>
          <div className="stat-card-v2-body">
            <span className="stat-card-v2-value">{stats?.openIssues || 23}</span>
            <span style={{ fontSize: '0.78rem', color: '#ef4444' }}>-5 from yesterday</span>
          </div>
        </div>

        {/* Stat 4: Completed Tasks */}
        <div className="stat-card-v2">
          <div className="stat-card-v2-header">
            <span>COMPLETED TASKS</span>
            <CheckCircle size={18} style={{ color: 'var(--text-muted)' }} />
          </div>
          <div className="stat-card-v2-body">
            <span className="stat-card-v2-value">{stats?.pendingTasks || 128}</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>This week</span>
          </div>
        </div>
      </div>

      {/* Row 2: Project Activity & Tech Stack */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.25rem' }} className="grid-2">
        {/* Project Activity Bar/Area Chart */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Project Activity</h3>
            <div style={{ display: 'flex', gap: '0.25rem', background: 'var(--bg-input)', padding: '0.2rem', borderRadius: 'var(--radius-sm)' }}>
              {['1W', '1M', '3M'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  style={{
                    background: timeRange === range ? 'var(--bg-card)' : 'none',
                    border: 'none',
                    color: timeRange === range ? 'var(--text-primary)' : 'var(--text-muted)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div style={{ width: '100%', height: 230, flex: 1 }}>
            <ResponsiveContainer>
              <BarChart data={activityData}>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip contentStyle={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }} />
                <Bar dataKey="commits" fill="rgba(124, 58, 237, 0.4)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tech Stack Card (Exact Image 4) */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <h3 style={{ fontSize: '1.05rem', margin: '0 0 1rem 0' }}>Tech Stack</h3>

          {/* Central JS/TS Block */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0.5rem 0' }}>
            <div
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '16px',
                background: 'var(--bg-input)',
                border: '4px solid #7c3aed',
                borderRightColor: '#06b6d4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '1.2rem',
                fontFamily: 'var(--font-family-mono)',
                color: '#fff',
                boxShadow: '0 0 20px rgba(124, 58, 237, 0.25)',
              }}
            >
              JS/TS
            </div>
          </div>

          {/* Tech List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#818cf8' }} />
                <span>TypeScript</span>
              </div>
              <span className="font-mono text-muted">45%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#7c3aed' }} />
                <span>React</span>
              </div>
              <span className="font-mono text-muted">30%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#06b6d4' }} />
                <span>Node.js</span>
              </div>
              <span className="font-mono text-muted">15%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#64748b' }} />
                <span>Other</span>
              </div>
              <span className="font-mono text-muted">10%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Recent Projects & Achievements */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.25rem' }} className="grid-2">
        {/* Recent Projects (Exact Image 4) */}
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.05rem', margin: 0 }}>Recent Projects</h3>
            <Link to="/projects" style={{ fontSize: '0.8rem', color: '#818cf8', fontWeight: 500 }}>
              View All
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Project Row 1 */}
            <div
              style={{
                padding: '0.85rem 1rem',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h4 style={{ fontSize: '0.92rem', marginBottom: '0.4rem' }}>Nexus Gateway API</h4>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <span className="chip" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: 'none', fontSize: '0.68rem' }}>
                    Node.js
                  </span>
                  <span className="chip" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: 'none', fontSize: '0.68rem' }}>
                    GraphQL
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '120px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                    <span>Progress</span>
                    <span>80%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: '80%', background: '#818cf8' }} />
                  </div>
                </div>

                <div className="avatar-group">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80" alt="" className="avatar avatar-sm" />
                  <span className="avatar-more">+2</span>
                </div>
              </div>
            </div>

            {/* Project Row 2 */}
            <div
              style={{
                padding: '0.85rem 1rem',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h4 style={{ fontSize: '0.92rem', marginBottom: '0.4rem' }}>Nova UI Components</h4>
                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <span className="chip" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8', border: 'none', fontSize: '0.68rem' }}>
                    React
                  </span>
                  <span className="chip" style={{ background: 'rgba(244, 63, 94, 0.15)', color: '#f43f5e', border: 'none', fontSize: '0.68rem' }}>
                    Tailwind
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '120px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
                    <span>Progress</span>
                    <span>45%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: '45%', background: '#06b6d4' }} />
                  </div>
                </div>

                <div className="avatar-group">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80" alt="" className="avatar avatar-sm" />
                  <span className="avatar-more">+1</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Card (Exact Image 4) */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.05rem', marginBottom: '1.25rem' }}>Achievements</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {/* Achievement 1 */}
            <div
              style={{
                padding: '0.75rem 0.85rem',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(245, 158, 11, 0.15)',
                  color: '#f59e0b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Bug size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.85rem', margin: 0 }}>Bug Hunter Elite</h4>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Resolved 50+ critical issues</span>
              </div>
            </div>

            {/* Achievement 2 */}
            <div
              style={{
                padding: '0.75rem 0.85rem',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Users size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.85rem', margin: 0 }}>Master Collaborator</h4>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Approved 100+ Pull Requests</span>
              </div>
            </div>

            {/* Achievement 3 */}
            <div
              style={{
                padding: '0.75rem 0.85rem',
                background: 'var(--bg-input)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(99, 102, 241, 0.15)',
                  color: '#818cf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Rocket size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.85rem', margin: 0 }}>Deployment King</h4>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>100 Deployments (92/100)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
