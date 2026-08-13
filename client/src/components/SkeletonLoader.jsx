import React from 'react';

export function SkeletonCard({ count = 1 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-card skeleton-card skeleton" style={{ marginBottom: '1rem' }} />
      ))}
    </>
  );
}

export function SkeletonStat({ count = 4 }) {
  return (
    <div className="grid-4" style={{ marginBottom: '2rem' }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="stat-card skeleton-stat skeleton" />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="glass-card" style={{ padding: '1rem' }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="skeleton skeleton-text"
          style={{ width: '100%', height: '36px', marginBottom: i === rows - 1 ? 0 : '0.75rem' }}
        />
      ))}
    </div>
  );
}

export default function SkeletonLoader({ type = 'card', count = 1 }) {
  if (type === 'stat') return <SkeletonStat count={count} />;
  if (type === 'table') return <SkeletonTable rows={count} />;
  return <SkeletonCard count={count} />;
}
