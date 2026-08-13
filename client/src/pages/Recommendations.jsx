import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Sparkles, ArrowRight, FolderKanban, Star, Award } from 'lucide-react';

export default function Recommendations() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const { addToast } = useNotifications();

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        // Fetch all showcase projects
        const res = await api.get('/showcase/projects');
        if (res.data.success) {
          const userSkills = user?.skills?.map((s) => s.name.toLowerCase()) || [];

          // Simple Matching Algorithm:
          // Match project tags against user skills.
          const matched = res.data.projects
            .map((p) => {
              const projectTags = p.tags?.map((t) => t.toLowerCase()) || [];
              const overlapping = projectTags.filter((tag) =>
                userSkills.some((skill) => skill.includes(tag) || tag.includes(skill))
              );

              // Calculate match weight
              const matchPercentage =
                userSkills.length > 0
                  ? Math.round((overlapping.length / Math.max(projectTags.length, 1)) * 100)
                  : 0;

              return {
                ...p,
                matchPercentage,
                overlappingTags: overlapping,
              };
            })
            // Filter only positive matches or fallback recommendations
            .filter((p) => p.matchPercentage > 0)
            .sort((a, b) => b.matchPercentage - a.matchPercentage);

          setRecommendations(matched);
        }
      } catch (error) {
        console.error(error);
        addToast('Failed to calculate workspace recommendations', 'danger');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [user]);

  return (
    <div className="animate-fade-in stagger-children">
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>AI Project Recommendations</h1>
          <p>Skill-matching recommendation engines displaying matching scores based on your technology profile.</p>
        </div>
      </div>

      {loading ? (
        <SkeletonLoader type="card" count={3} />
      ) : recommendations.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No Project Recommendations Yet"
          description="Go to 'Skill Analytics' to add technologies (React, Node, etc.) to calculate matches."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div
            className="glass-card"
            style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(6, 182, 212, 0.1))',
            }}
          >
            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} style={{ color: 'var(--accent)' }} />
              <span>Skill-Based matching algorithm active</span>
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0, lineHeight: '1.6' }}>
              We analyzed your programming language profile (
              {user?.skills?.map((s) => s.name).join(', ') || 'No skills set'}
              ) and compared them with public student repositories on the Showcase catalog.
            </p>
          </div>

          <div className="grid-3">
            {recommendations.map((rec) => (
              <div
                key={rec._id}
                className="glass-card flex-col justify-between"
                style={{ display: 'flex', minHeight: '320px' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className="badge badge-healthy" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                      Match: {rec.matchPercentage}%
                    </span>
                    <span className="badge badge-active">{rec.status}</span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{rec.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.5' }}>
                    {rec.description}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    Matched Skill Tags:
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                      {rec.overlappingTags.map((tag, i) => (
                        <span key={i} className="chip" style={{ fontSize: '0.65rem', padding: '0.1rem 0.45rem' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>By: {rec.owner?.name}</span>
                    <Link to={`/showcase`} className="btn btn-secondary btn-sm" style={{ height: '30px' }}>
                      <span>Showcase View</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
