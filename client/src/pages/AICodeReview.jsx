import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import { useNotifications } from '../context/NotificationContext';
import {
  BrainCircuit,
  ShieldAlert,
  Zap,
  CheckCircle,
  AlertTriangle,
  Code2,
  Sparkles,
  Shield,
  Activity,
  Award,
} from 'lucide-react';

export default function AICodeReview() {
  const location = useLocation();
  const [code, setCode] = useState(`// Sample React & Express Authentication Snippet
const jwt = require('jsonwebtoken');

function authenticateUser(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.sendStatus(401);

  // Warning: Loose equality check on token
  if (token == 'insecure_token') {
    return next();
  }

  jwt.verify(token, 'hardcoded_secret_key_123', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}`);

  const [language, setLanguage] = useState('javascript');
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  const [result, setResult] = useState(null);

  const { addToast } = useNotifications();

  // Load incoming code from navigation state if redirected from Monaco Editor
  useEffect(() => {
    if (location.state?.incomingCode) {
      setCode(location.state.incomingCode);
      if (location.state.incomingLanguage) {
        setLanguage(location.state.incomingLanguage);
      }
      addToast('Imported workspace code into AI Review Engine', 'success');
    }
  }, [location.state]);

  const handleReview = async () => {
    if (!code.trim()) {
      addToast('Please enter or paste code for evaluation.', 'warning');
      return;
    }

    setLoading(true);
    setResult(null);

    // Dynamic loading stages animation
    const stages = [
      'Initializing Static Analysis Engine...',
      'Scanning for hardcoded credentials & tokens...',
      'Evaluating algorithmic loop complexity...',
      'Computing maintainability & readability scores...',
    ];

    let stageIdx = 0;
    setLoadingStage(stages[0]);
    const interval = setInterval(() => {
      stageIdx++;
      if (stageIdx < stages.length) {
        setLoadingStage(stages[stageIdx]);
      }
    }, 900);

    try {
      const res = await api.post('/ai/review', { code, language });
      clearInterval(interval);
      if (res.data.success) {
        setResult(res.data.review);
        addToast('Code evaluation complete!', 'success');
      }
    } catch (error) {
      clearInterval(interval);
      addToast(error.response?.data?.message || 'Code analysis failed', 'danger');
    } finally {
      setLoading(false);
      setLoadingStage('');
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header Banner */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: '1.8rem', margin: 0 }}>AI Code Quality & Security Review</h1>
          <span className="badge badge-info" style={{ padding: '0.4rem 0.85rem' }}>
            <Sparkles size={14} />
            <span>{result?.mode || 'Autonomic Static Reviewer'}</span>
          </span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Static syntax audit, security risk identification, and readability analysis.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'stretch' }} className="grid-2">
        {/* Left Column: Monaco Code Editor Input Box */}
        <div className="glass-card flex-col" style={{ display: 'flex' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <label className="form-label" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Code2 size={18} style={{ color: 'var(--primary)' }} />
              <span>Paste Code Snippet</span>
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="form-select"
              style={{ width: '140px', padding: '0.4rem 0.6rem' }}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="html">HTML / CSS</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>
          </div>

          <textarea
            rows={20}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="form-textarea"
            style={{
              fontFamily: 'var(--font-family-mono)',
              fontSize: '0.85rem',
              lineHeight: '1.6',
              whiteSpace: 'pre',
              flex: 1,
              background: '#070a13',
              color: '#a5b4fc',
              border: '1px solid var(--border-color)',
            }}
          />

          <button onClick={handleReview} disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '1.25rem' }}>
            {loading ? (
              <span>Analyzing Code Syntax & Security...</span>
            ) : (
              <>
                <BrainCircuit size={18} />
                <span>Run AI Code Review</span>
              </>
            )}
          </button>
        </div>

        {/* Right Column: Dynamic Analysis Output Panel */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {loading && (
            <div className="glass-card flex-col items-center justify-between" style={{ display: 'flex', flex: 1, padding: '4rem 2rem', textAlign: 'center', justifyContent: 'center', gap: '1.5rem' }}>
              <div className="animate-pulse-ring" style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                <BrainCircuit size={32} className="animate-pop" />
              </div>
              <div>
                <h4 style={{ marginBottom: '0.5rem' }}>Evaluating Project Code</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{loadingStage}</p>
              </div>
            </div>
          )}

          {!loading && !result && (
            <div className="glass-card" style={{ textAlign: 'center', padding: '5rem 2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <BrainCircuit size={48} style={{ color: 'var(--primary)', marginBottom: '1.25rem', opacity: 0.8, alignSelf: 'center' }} />
              <h3>Ready for Code Audit</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', maxWidth: '360px', margin: '0 auto' }}>
                Paste code or write inside the Monaco workspace, then run AI review to fetch code health, security index, and metrics.
              </p>
            </div>
          )}

          {!loading && result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1 }}>
              {/* Score index cards */}
              <div className="glass-card grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1.25rem' }}>
                <div style={{ textAlign: 'center', borderRight: '1px solid var(--border-color)', paddingRight: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Code Quality</span>
                  <h2 style={{ fontSize: '2.5rem', margin: '0.2rem 0 0', fontWeight: 800, color: result.codeQualityScore >= 80 ? 'var(--success)' : 'var(--warning)' }}>
                    {result.codeQualityScore}%
                  </h2>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Readability Score</span>
                  <h2 style={{ fontSize: '2.5rem', margin: '0.2rem 0 0', fontWeight: 800, color: 'var(--primary)' }}>
                    {result.readabilityScore}%
                  </h2>
                </div>
              </div>

              {/* Security Risk Panel */}
              <div className="glass-card">
                <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)' }}>
                  <ShieldAlert size={18} />
                  <span>Security Vulnerabilities & Risks</span>
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {result.securityRisks?.map((sec, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '0.75rem 1rem',
                        background: 'var(--bg-input)',
                        borderRadius: 'var(--radius-sm)',
                        borderLeft: `4px solid ${sec.severity === 'Critical' || sec.severity === 'High' ? 'var(--danger)' : 'var(--warning)'}`,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                        <strong style={{ fontSize: '0.85rem' }}>{sec.issue}</strong>
                        <span className="badge badge-critical" style={{ fontSize: '0.65rem' }}>{sec.severity}</span>
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>{sec.recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bugs & Suggestion Panel */}
              <div className="glass-card">
                <h4 style={{ fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--warning)' }}>
                  <AlertTriangle size={18} />
                  <span>Quality Suggestions & Optimizations</span>
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {result.bugs?.map((b, idx) => (
                    <div key={idx} style={{ padding: '0.75rem 1rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)' }}>
                      <span className="badge badge-warning" style={{ fontSize: '0.65rem', marginBottom: '0.35rem' }}>Syntax Quality</span>
                      <p style={{ margin: '0 0 0.25rem 0', fontWeight: 600, fontSize: '0.85rem' }}>{b.issue}</p>
                      <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--success)' }}>Fix: {b.fix}</p>
                    </div>
                  ))}

                  {result.performanceSuggestions?.map((p, idx) => (
                    <div key={idx} style={{ padding: '0.75rem 1rem', background: 'var(--bg-input)', borderRadius: 'var(--radius-sm)' }}>
                      <span className="badge badge-info" style={{ fontSize: '0.65rem', marginBottom: '0.35rem' }}>{p.type}</span>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{p.suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
