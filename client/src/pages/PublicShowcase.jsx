import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { Globe, GitBranch, Activity, Layers, ExternalLink, Heart, Bookmark, Search, Filter } from 'lucide-react';

export default function PublicShowcase() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Likes & Bookmarks Local State for UI
  const [likes, setLikes] = useState(() => JSON.parse(localStorage.getItem('devspace_likes') || '{}'));
  const [bookmarks, setBookmarks] = useState(() => JSON.parse(localStorage.getItem('devspace_bookmarks') || '{}'));

  useEffect(() => {
    const fetchPublicProjects = async () => {
      try {
        const res = await api.get('/showcase/projects');
        if (res.data.success) {
          setProjects(res.data.projects);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPublicProjects();
  }, []);

  const handleToggleLike = (projectId) => {
    setLikes((prev) => {
      const updated = { ...prev, [projectId]: !prev[projectId] };
      localStorage.setItem('devspace_likes', JSON.stringify(updated));
      return updated;
    });
  };

  const handleToggleBookmark = (projectId) => {
    setBookmarks((prev) => {
      const updated = { ...prev, [projectId]: !prev[projectId] };
      localStorage.setItem('devspace_bookmarks', JSON.stringify(updated));
      return updated;
    });
  };

  const categories = ['All', 'Web Development', 'AI/ML', 'Data Science', 'Mobile', 'Full Stack'];

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeCategory === 'All') return matchesSearch;
    return (
      matchesSearch && p.tags?.some((t) => t.toLowerCase() === activeCategory.toLowerCase())
    );
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }} className="animate-fade-in stagger-children">
      {/* Header Banner */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            background: 'var(--primary-light)',
            borderRadius: '20px',
            color: 'var(--primary)',
            fontSize: '0.85rem',
            fontWeight: 600,
            marginBottom: '1rem',
          }}
        >
          <Globe size={16} />
          <span>Student Software Showcase Catalog</span>
        </div>
        <h1 style={{ fontSize: '2.8rem', marginBottom: '0.75rem' }}>Public Engineering Projects</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto' }}>
          Explore full-stack software applications developed by student developers at Coimbatore Institute of Technology.
        </p>
      </div>

      {/* Filter and Search Bar controls */}
      <div
        className="glass-card"
        style={{
          marginBottom: '2rem',
          padding: '1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
          flexWrap: 'wrap',
        }}
      >
        {/* Search */}
        <div className="input-with-icon" style={{ flex: 1, minWidth: '260px' }}>
          <Search size={16} className="input-icon" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
          />
        </div>

        {/* Categories filters */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <SkeletonLoader type="card" count={3} />
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={Globe}
          title="No Showcase Projects Listed"
          description="Be the first to list a public project. Enable 'Publish on Showcase' inside your project settings."
        />
      ) : (
        <div className="grid-3">
          {filteredProjects.map((p) => {
            const isLiked = !!likes[p._id];
            const isBookmarked = !!bookmarks[p._id];

            return (
              <div
                key={p._id}
                className="glass-card flex-col justify-between"
                style={{ display: 'flex', minHeight: '380px' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <span className="badge badge-healthy">Health Score: {p.healthScore || 85}%</span>
                    <span className="badge badge-active">{p.status}</span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{p.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: '1.6' }}>
                    {p.description}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                    {p.tags?.map((t, idx) => (
                      <span key={idx} className="chip chip-neutral" style={{ fontSize: '0.7rem' }}>
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: 'auto' }}>
                  {/* Owner profile card info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
                    <img src={p.owner?.avatar} alt="" className="avatar avatar-md" />
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <h5 style={{ fontSize: '0.85rem', margin: 0 }} className="truncate">
                        {p.owner?.name}
                      </h5>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {p.owner?.department || 'CIT Department'}
                      </span>
                    </div>
                  </div>

                  {/* Quick engagement actions */}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {p.repositoryUrl && (
                      <a
                        href={p.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                        style={{ flex: 1 }}
                      >
                        <GitBranch size={15} />
                        <span>Source Code</span>
                      </a>
                    )}
                    <button
                      onClick={() => handleToggleLike(p._id)}
                      className={`btn btn-secondary btn-sm btn-icon`}
                      style={{ color: isLiked ? 'var(--danger)' : 'var(--text-secondary)' }}
                      title="Like Project"
                    >
                      <Heart size={16} fill={isLiked ? 'var(--danger)' : 'none'} />
                    </button>
                    <button
                      onClick={() => handleToggleBookmark(p._id)}
                      className={`btn btn-secondary btn-sm btn-icon`}
                      style={{ color: isBookmarked ? 'var(--warning)' : 'var(--text-secondary)' }}
                      title="Bookmark Project"
                    >
                      <Bookmark size={16} fill={isBookmarked ? 'var(--warning)' : 'none'} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
