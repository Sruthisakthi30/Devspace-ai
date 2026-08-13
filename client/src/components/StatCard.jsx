import React from 'react';

export default function StatCard({ title, value, icon: Icon, trend, color, isPositive = true }) {
  return (
    <div className="stat-card animate-fade-in">
      <div className="stat-card-header">
        <div>
          <span className="stat-card-label">{title}</span>
          <div className="stat-card-value" style={{ marginTop: '0.35rem', color: color || 'var(--text-primary)' }}>
            {value}
          </div>
        </div>
        {Icon && (
          <div
            className="stat-card-icon"
            style={{
              backgroundColor: color ? `${color}18` : 'var(--primary-light)',
              color: color || 'var(--primary)',
            }}
          >
            <Icon size={22} />
          </div>
        )}
      </div>

      {trend && (
        <div className={`stat-card-trend ${isPositive ? 'positive' : 'negative'}`}>
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}
