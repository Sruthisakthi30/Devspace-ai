import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SkeletonLoader from '../components/SkeletonLoader';
import { Award, ShieldCheck, Zap, Bug, Users, Clock, Flame, Rocket } from 'lucide-react';

export default function Achievements() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/analytics/dashboard');
        if (res.data.success) {
          setStats(res.data.stats);
        }
      } catch (error) {
        console.error('Failed to load achievements stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const totalProjects = stats?.totalProjects || 0;
  const completedProjects = stats?.completedProjects || 0;
  const pendingTasks = stats?.pendingTasks || 0;
  const openIssues = stats?.openIssues || 0;
  const productivityScore = stats?.productivityScore || 0;

  const badges = [
    {
      key: 'first_project',
      title: 'First Project',
      desc: 'Create at least one project workspace to organize tasks.',
      icon: Rocket,
      unlocked: totalProjects >= 1,
      requirement: '1 Project required',
    },
    {
      key: 'fast_finisher',
      title: 'Project Master',
      desc: 'Complete at least 1 workspace project milestones.',
      icon: Zap,
      unlocked: completedProjects >= 1,
      requirement: '1 Completed project required',
    },
    {
      key: 'bug_hunter',
      title: 'Bug Hunter',
      desc: 'Assigned to a workspace where bugs are tracked.',
      icon: Bug,
      unlocked: openIssues >= 0 && totalProjects >= 1,
      requirement: 'Unresolved bug queue active',
    },
    {
      key: 'high_velocity',
      title: 'High Velocity',
      desc: 'Adhere to deadlines and score 80%+ on productivity index.',
      icon: Flame,
      unlocked: productivityScore >= 80,
      requirement: '80%+ Productivity index required',
    },
  ];

  if (loading) {
    return (
      <div style={{ padding: '2rem' }}>
        <SkeletonLoader type="stat" count={4} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in stagger-children">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Developer Achievements & Badges</h1>
          <p>Earn professional recognition based on live workspace analytics and project delivery.</p>
        </div>
      </div>

      <div className="grid-4">
        {badges.map((b) => {
          const Icon = b.icon;
          return (
            <div
              key={b.key}
              className={`achievement-card ${b.unlocked ? 'unlocked animate-pop' : 'locked'}`}
              style={{
                background: b.unlocked
                  ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(139, 92, 246, 0.08))'
                  : 'var(--bg-card)',
              }}
            >
              <div
                className="achievement-icon-wrap"
                style={{
                  background: b.unlocked ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--bg-input)',
                  color: '#fff',
                }}
              >
                <Icon size={26} />
              </div>

              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{b.title}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{b.desc}</p>

              <div style={{ marginTop: 'auto', paddingTop: '1rem', width: '100%' }}>
                <span className={`badge ${b.unlocked ? 'badge-healthy' : 'badge-archived'}`}>
                  {b.unlocked ? 'Unlocked' : b.requirement}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
