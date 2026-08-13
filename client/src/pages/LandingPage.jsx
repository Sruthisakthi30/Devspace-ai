import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Code2, Lock, ShieldAlert, Check, Globe, Sparkles, Folder, Terminal, Cpu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleNavClick = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#090d16' }}>
      {/* Top Header */}
      <header
        style={{
          height: '64px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 3rem',
          background: 'rgba(9, 13, 22, 0.85)',
          backdropFilter: 'blur(12px)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 800,
              fontSize: '0.9rem',
              fontFamily: 'var(--font-family-mono)',
            }}
          >
            D
          </div>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>DevSpace AI</span>
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem', fontSize: '0.85rem' }}>
          <button onClick={() => handleNavClick('features')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.85rem' }}>
            Features
          </button>
          <Link to="/productivity" style={{ color: 'var(--text-secondary)' }}>Analytics</Link>
          <Link to="/showcase" style={{ color: 'var(--text-secondary)' }}>Showcase</Link>
          <button onClick={() => handleNavClick('docs')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.85rem' }}>
            Docs
          </button>
          <span style={{ color: 'var(--border-color)' }}>|</span>
          {user ? (
            <Link to="/dashboard" className="btn btn-deploy" style={{ padding: '0.4rem 1rem' }}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" style={{ color: 'var(--text-secondary)' }}>Log in</Link>
              <Link to="/register" className="btn btn-deploy" style={{ padding: '0.4rem 1rem' }}>
                Get Started
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Main Hero Content */}
      <main style={{ flex: 1, padding: '5rem 2rem 4rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {/* Pill Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              background: 'rgba(148, 163, 184, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              fontSize: '0.72rem',
              color: '#94a3b8',
              fontFamily: 'var(--font-family-mono)',
              letterSpacing: '0.05em',
              marginBottom: '2rem',
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#94a3b8' }} />
            <span>DEVSPACE AI 2.0 IS LIVE</span>
          </div>

          {/* Main Headline */}
          <h1
            style={{
              fontSize: '4.5rem',
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              marginBottom: '1.5rem',
              color: '#ffffff',
            }}
          >
            Build.{' '}
            <span style={{ color: '#60a5fa' }}>
              Review.
            </span>{' '}
            Collaborate.
            <br />
            Grow.
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              maxWidth: '720px',
              margin: '0 auto 2.5rem',
              lineHeight: 1.6,
            }}
          >
            The premium MERN platform for elite engineering teams. Accelerate your workflow with deeply integrated AI code review, advanced analytics, and seamless project collaboration.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '4.5rem' }}>
            <button
              onClick={() => navigate(user ? '/dashboard' : '/register')}
              className="btn btn-deploy"
              style={{ padding: '0.75rem 1.75rem', fontSize: '0.95rem' }}
            >
              Get Started
            </button>
            <button
              onClick={() => navigate('/showcase')}
              className="btn btn-secondary"
              style={{ padding: '0.75rem 1.75rem', fontSize: '0.95rem' }}
            >
              Explore Showcase
            </button>
          </div>

          {/* Interactive Window Frame Mockup */}
          <div
            className="glass-card"
            style={{
              maxWidth: '900px',
              margin: '0 auto',
              padding: 0,
              border: '1px solid var(--border-color)',
              borderRadius: '14px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
              overflow: 'hidden',
              textAlign: 'left',
            }}
          >
            {/* Top Window Bar */}
            <div
              style={{
                height: '38px',
                background: '#0c101a',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 1rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#334155' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#334155' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#334155' }} />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-family-mono)',
                }}
              >
                <Lock size={12} />
                <span>devspace.ai/workspace/cora</span>
              </div>

              <div style={{ width: '30px' }} />
            </div>

            {/* Mockup Inside Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr 280px', height: '360px', background: '#080b11' }}>
              {/* Mockup Sidebar */}
              <div style={{ borderRight: '1px solid var(--border-color)', padding: '1rem 0.5rem', fontSize: '0.78rem' }}>
                <button
                  onClick={() => navigate('/dashboard')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.4rem 0.6rem',
                    background: 'rgba(255,255,255,0.06)',
                    borderRadius: '4px',
                    color: '#ffffff',
                    fontWeight: 600,
                    marginBottom: '0.4rem',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => navigate('/projects')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.4rem 0.6rem',
                    color: 'var(--text-muted)',
                    marginBottom: '0.4rem',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  My Projects
                </button>
                <button
                  onClick={() => navigate('/workspace')}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.4rem 0.6rem',
                    color: 'var(--text-muted)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Workspace
                </button>
              </div>

              {/* Mockup Editor */}
              <div style={{ padding: '1.25rem', fontFamily: 'var(--font-family-mono)', fontSize: '0.8rem', color: '#cbd5e1', lineHeight: '1.6', overflowX: 'auto' }}>
                <div style={{ color: '#ffffff', fontWeight: 700, marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Authentication.ts</span>
                  <span style={{ fontSize: '0.7rem', color: '#06b6d4' }}>● Syncing</span>
                </div>
                <p><span style={{ color: '#06b6d4' }}>import</span> &#123; NextAuth &#125; <span style={{ color: '#06b6d4' }}>from</span> <span style={{ color: '#34d399' }}>'next-auth'</span>;</p>
                <p><span style={{ color: '#06b6d4' }}>import</span> Providers <span style={{ color: '#06b6d4' }}>from</span> <span style={{ color: '#34d399' }}>'next-auth/providers'</span>;</p>
                <br />
                <p style={{ paddingLeft: '1rem' }}><span style={{ color: '#6366f1' }}>export default</span> NextAuth(&#123;</p>
                <p style={{ paddingLeft: '2rem' }}>providers: [</p>
                <p style={{ paddingLeft: '3rem' }}>Providers.GitHub(&#123;</p>
                <p style={{ paddingLeft: '4rem' }}>clientId: process.env.GITHUB_ID,</p>
                <p style={{ paddingLeft: '3rem' }}>&#125;)</p>
                <p style={{ paddingLeft: '2rem' }}>]</p>
                <p style={{ paddingLeft: '1rem' }}>&#125;);</p>
              </div>

              {/* Mockup AI Panel Overlay */}
              <div style={{ borderLeft: '1px solid var(--border-color)', padding: '1rem', background: '#0c101a', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#818cf8', fontWeight: 700 }}>
                  <span>⚡ AI Review Active</span>
                  <span style={{ color: 'var(--text-muted)' }}>×</span>
                </div>

                <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.75rem', borderRadius: '6px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f43f5e', marginBottom: '0.35rem' }}>
                    ⚠ Security Vulnerability
                  </div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: '1.4', margin: 0 }}>
                    Hardcoded environment variable usage detected. Consider using a typed config wrapper to ensure runtime validation.
                  </p>
                </div>

                <div style={{ background: '#060911', padding: '0.5rem', borderRadius: '4px', fontFamily: 'var(--font-family-mono)', fontSize: '0.68rem', border: '1px solid var(--border-color)' }}>
                  <p style={{ color: '#f43f5e', margin: 0 }}>- clientId: process.env.GITHUB_ID</p>
                  <p style={{ color: '#10b981', margin: 0 }}>+ clientId: env.GITHUB_CLIENT_ID</p>
                </div>

                <button
                  onClick={() => navigate('/ai-review')}
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%', marginTop: 'auto', background: 'rgba(255,255,255,0.06)' }}
                >
                  Apply Fix
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Grid Section */}
      <section id="features" style={{ padding: '5rem 2rem', background: 'rgba(15, 23, 42, 0.3)', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Engineered for Developer Productivity</h2>
            <p style={{ color: 'var(--text-secondary)' }}>All-in-one suite for student software development and team collaboration.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <Sparkles size={24} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>AI Code Review</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Automated static analysis engine scanning for loose equality, unhandled errors, and code quality scores.
              </p>
              <button onClick={() => navigate('/ai-review')} className="btn btn-secondary btn-sm" style={{ marginTop: '1rem' }}>
                Try Review Engine
              </button>
            </div>

            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <Code2 size={24} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Monaco IDE Workspace</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                In-browser code editor with snapshot version history, file tree hierarchy, and single-click rollbacks.
              </p>
              <button onClick={() => navigate('/workspace')} className="btn btn-secondary btn-sm" style={{ marginTop: '1rem' }}>
                Open IDE
              </button>
            </div>

            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <Folder size={24} style={{ color: 'var(--success)', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Project Health Index</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Real-time 0–100 health metrics calculated dynamically from task velocity, open issues, and deadline proximity.
              </p>
              <button onClick={() => navigate('/projects')} className="btn btn-secondary btn-sm" style={{ marginTop: '1rem' }}>
                View Projects
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Rich Multi-Column Footer Section */}
      <footer
        id="docs"
        style={{
          borderTop: '1px solid var(--border-color)',
          padding: '4rem 3rem 2rem',
          background: '#060911',
          fontSize: '0.85rem',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: '2.5rem', marginBottom: '3rem' }}>
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  background: '#3b82f6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-family-mono)',
                }}
              >
                D
              </div>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff' }}>DevSpace AI</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: '1.6', maxWidth: '300px', marginBottom: '1rem' }}>
              Intelligent Student Project & Productivity Platform designed for elite engineering teams and academic lab evaluation.
            </p>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-family-mono)' }}>
              CIT 22MDC55 Full Stack Application Development Lab Project
            </span>
          </div>

          {/* Product Col */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#ffffff', marginBottom: '1rem', fontWeight: 700 }}>Workspace</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem' }}>
              <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Dashboard</button>
              <button onClick={() => navigate('/projects')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>My Projects</button>
              <button onClick={() => navigate('/workspace')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Monaco Workspace</button>
              <button onClick={() => navigate('/kanban')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Kanban Board</button>
              <button onClick={() => navigate('/issues')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Issue Tracker</button>
            </div>
          </div>

          {/* Intelligence Col */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#ffffff', marginBottom: '1rem', fontWeight: 700 }}>Intelligence</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem' }}>
              <button onClick={() => navigate('/ai-review')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>AI Code Review</button>
              <button onClick={() => navigate('/productivity')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>DevScore Index</button>
              <button onClick={() => navigate('/skills')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Skill Analytics</button>
              <button onClick={() => navigate('/recommendations')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Recommendations</button>
              <button onClick={() => navigate('/achievements')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Badges</button>
            </div>
          </div>

          {/* Community Col */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#ffffff', marginBottom: '1rem', fontWeight: 700 }}>Community</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem' }}>
              <button onClick={() => navigate('/showcase')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Public Showcase</button>
              <button onClick={() => navigate('/profile')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Developer Portfolio</button>
              <button onClick={() => navigate('/settings')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', textAlign: 'left', cursor: 'pointer' }}>Settings</button>
            </div>
          </div>

          {/* Legal / Academic Col */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#ffffff', marginBottom: '1rem', fontWeight: 700 }}>Academic</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.8rem' }}>
              <a href="#docs" style={{ color: 'var(--text-muted)' }}>Documentation</a>
              <a href="#privacy" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
              <a href="#terms" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>CIT Coimbatore</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span>© 2026 DevSpace AI. All rights reserved.</span>
          <span>Coimbatore Institute of Technology — M.Sc. Decision and Computing Sciences</span>
        </div>
      </footer>
    </div>
  );
}
