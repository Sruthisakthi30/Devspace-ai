import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, ArrowRight, Code2 } from 'lucide-react';
import Toast from '../components/Toast';

export default function PublicLayout() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-app)' }}>
      {/* Public Header */}
      <header style={{
        height: '70px',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 3rem',
        background: 'var(--bg-header)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            <Code2 size={20} />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, background: 'linear-gradient(135deg, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            DevSpace AI
          </span>
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <Link to="/" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Home</Link>
          <Link to="/showcase" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Public Showcase</Link>
          <a href="#features" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Features</a>
          <a href="#srs" style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>SRS / Documentation</a>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={toggleTheme} className="btn btn-secondary" style={{ width: '38px', height: '38px', padding: 0, borderRadius: '50%' }}>
            {theme === 'dark' ? <Sun size={18} style={{ color: '#f59e0b' }} /> : <Moon size={18} />}
          </button>

          {user ? (
            <Link to="/dashboard" className="btn btn-primary">
              <span>Go to Dashboard</span>
              <ArrowRight size={16} />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary">Login</Link>
              <Link to="/register" className="btn btn-primary">Get Started</Link>
            </>
          )}
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer id="srs" style={{ background: 'var(--bg-sidebar)', borderTop: '1px solid var(--border-color)', padding: '3rem 3rem 1.5rem', marginTop: '4rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', background: 'linear-gradient(135deg, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              DevSpace AI Platform
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Intelligent Collaborative Student Project & Productivity Management SaaS application built for 22MDC55 Full Stack Application Development Lab Evaluation.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>Academic Context</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
              M.Sc. Decision and Computing Sciences<br />
              Coimbatore Institute of Technology<br />
              Course Code: 22MDC55
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>Architecture</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
              MERN Stack (MongoDB, Express, React, Node)<br />
              JWT Auth, Monaco Editor, Recharts<br />
              REST API & MVC Server Pattern
            </p>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '2rem', paddingTop: '1rem', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          © 2026 DevSpace AI – Full Stack SaaS Project Management Platform. All rights reserved.
        </div>
      </footer>
      <Toast />
    </div>
  );
}
