import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { useNotifications } from '../context/NotificationContext';
import {
  Folder,
  ChevronRight,
  ChevronDown,
  FileCode,
  FileText,
  X,
  Sparkles,
  Bot,
  AlertTriangle,
  Info,
  Send,
  Plus,
  Trash2,
  MoreHorizontal,
} from 'lucide-react';

export default function CodeWorkspace() {
  const [activeTab, setActiveTab] = useState('index.js');
  const [explorerOpen, setExplorerOpen] = useState(true);
  const [srcOpen, setSrcOpen] = useState(true);

  // File Code State
  const [codeIndexJs, setCodeIndexJs] = useState(`import { express } from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import userRoutes from './routes/userRoutes.js';

// Initialize application
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use('/api/users', userRoutes);

/*
  TODO: Implement error handling middleware
  Ref: Issue #42 - Unhandled Promise Rejections
*/
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});`);

  const [codeApiJs, setCodeApiJs] = useState(`import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export default api;`);

  const [codePackageJson, setCodePackageJson] = useState(`{
  "name": "project-alpha",
  "version": "1.0.0",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js"
  }
}`);

  // AI Assistant Drawer State
  const [isReviewing, setIsReviewing] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);

  // Scores State
  const [scores, setScores] = useState({ quality: 82, security: 95, performance: 70 });

  const { addToast } = useNotifications();

  const handleRunReview = () => {
    setIsReviewing(true);
    addToast('Analyzing src/index.js for security and quality...', 'info');
    setTimeout(() => {
      setIsReviewing(false);
      setScores({ quality: 88, security: 98, performance: 75 });
      addToast('AI Code Review updated!', 'success');
    }, 900);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `In \`${activeTab}\`, consider wrapping asynchronous handlers in \`try/catch\` or an \`asyncHandler\` wrapper to avoid crashing the Express loop.`,
        },
      ]);
    }, 600);
  };

  const getCurrentCode = () => {
    if (activeTab === 'api.js') return codeApiJs;
    if (activeTab === 'package.json') return codePackageJson;
    return codeIndexJs;
  };

  const handleCodeChange = (val) => {
    const value = val || '';
    if (activeTab === 'api.js') setCodeApiJs(value);
    else if (activeTab === 'package.json') setCodePackageJson(value);
    else setCodeIndexJs(value);
  };

  const getLanguage = () => {
    if (activeTab === 'package.json') return 'json';
    return 'javascript';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 90px)', margin: '-1.5rem' }}>
      {/* Top Workspace Path Bar */}
      <div
        style={{
          height: '40px',
          background: '#090c13',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 1.25rem',
          fontSize: '0.82rem',
          fontFamily: 'var(--font-family-mono)',
          color: 'var(--text-secondary)',
        }}
      >
        <span>project-alpha</span>
        <span style={{ margin: '0 0.4rem', color: 'var(--text-muted)' }}>/</span>
        <span>src</span>
        <span style={{ margin: '0 0.4rem', color: 'var(--text-muted)' }}>/</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{activeTab}</span>
      </div>

      {/* Main 3-Column Studio Layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Column 1: Explorer Pane */}
        <div
          style={{
            width: '220px',
            background: '#0a0e17',
            borderRight: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            fontSize: '0.82rem',
          }}
        >
          <div
            style={{
              padding: '0.65rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--text-muted)',
              letterSpacing: '0.06em',
            }}
          >
            <span>EXPLORER</span>
            <MoreHorizontal size={14} style={{ cursor: 'pointer' }} />
          </div>

          <div style={{ padding: '0.25rem 0' }}>
            {/* Folder: project-alpha */}
            <div
              onClick={() => setExplorerOpen(!explorerOpen)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.35rem 0.75rem',
                cursor: 'pointer',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {explorerOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <Folder size={15} style={{ color: '#818cf8' }} />
              <span>project-alpha</span>
            </div>

            {explorerOpen && (
              <div style={{ paddingLeft: '1rem' }}>
                {/* node_modules */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.3rem 0.75rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <ChevronRight size={14} />
                  <Folder size={14} />
                  <span>node_modules</span>
                </div>

                {/* src */}
                <div
                  onClick={() => setSrcOpen(!srcOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.3rem 0.75rem',
                    cursor: 'pointer',
                    color: 'var(--text-primary)',
                  }}
                >
                  {srcOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  <Folder size={14} style={{ color: '#818cf8' }} />
                  <span>src</span>
                </div>

                {srcOpen && (
                  <div style={{ paddingLeft: '1rem' }}>
                    <div
                      onClick={() => setActiveTab('api.js')}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.3rem 0.75rem',
                        cursor: 'pointer',
                        background: activeTab === 'api.js' ? 'rgba(124, 58, 237, 0.2)' : 'none',
                        color: activeTab === 'api.js' ? '#a5b4fc' : 'var(--text-secondary)',
                        borderRadius: '4px',
                      }}
                    >
                      <FileCode size={14} style={{ color: '#06b6d4' }} />
                      <span>api.js</span>
                    </div>

                    <div
                      onClick={() => setActiveTab('index.js')}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.3rem 0.75rem',
                        cursor: 'pointer',
                        background: activeTab === 'index.js' ? 'rgba(124, 58, 237, 0.25)' : 'none',
                        color: activeTab === 'index.js' ? '#ffffff' : 'var(--text-secondary)',
                        borderRadius: '4px',
                        fontWeight: activeTab === 'index.js' ? 600 : 400,
                      }}
                    >
                      <FileCode size={14} style={{ color: '#06b6d4' }} />
                      <span>index.js</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.3rem 0.75rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <FileCode size={14} style={{ color: '#f43f5e' }} />
                      <span>styles.css</span>
                    </div>
                  </div>
                )}

                {/* Root Files */}
                <div
                  onClick={() => setActiveTab('package.json')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.3rem 0.75rem',
                    cursor: 'pointer',
                    background: activeTab === 'package.json' ? 'rgba(124, 58, 237, 0.2)' : 'none',
                    color: activeTab === 'package.json' ? '#a5b4fc' : 'var(--text-secondary)',
                    borderRadius: '4px',
                  }}
                >
                  <FileText size={14} style={{ color: '#f59e0b' }} />
                  <span>package.json</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.3rem 0.75rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <FileText size={14} />
                  <span>README.md</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Center Editor & Bottom Terminal Drawer */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#090d16', overflow: 'hidden' }}>
          {/* File Tabs */}
          <div
            style={{
              height: '38px',
              background: '#0c101a',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {['index.js', 'api.js', 'package.json'].map((tab) => (
              <div
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  height: '100%',
                  padding: '0 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-family-mono)',
                  cursor: 'pointer',
                  background: activeTab === tab ? '#090d16' : 'transparent',
                  borderRight: '1px solid var(--border-color)',
                  borderTop: activeTab === tab ? '2px solid #7c3aed' : 'none',
                  color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                <span>{tab}</span>
                {activeTab === tab && <X size={12} style={{ color: 'var(--text-muted)' }} />}
              </div>
            ))}
          </div>

          {/* Monaco Code Editor */}
          <div style={{ flex: 1 }}>
            <Editor
              height="100%"
              language={getLanguage()}
              theme="vs-dark"
              value={getCurrentCode()}
              onChange={handleCodeChange}
              options={{
                fontSize: 13,
                minimap: { enabled: true },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                fontFamily: 'JetBrains Mono, Fira Code, monospace',
              }}
            />
          </div>

          {/* Bottom Terminal Drawer (Exact Image 1) */}
          <div
            style={{
              height: '180px',
              borderTop: '1px solid var(--border-color)',
              background: '#070a12',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Drawer Tabs Bar */}
            <div
              style={{
                height: '32px',
                background: '#0b0f19',
                borderBottom: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 0.85rem',
                fontSize: '0.72rem',
                fontFamily: 'var(--font-family-mono)',
                fontWeight: 700,
              }}
            >
              <div style={{ display: 'flex', gap: '1rem' }}>
                <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>
                  PROBLEMS <span className="badge badge-danger" style={{ fontSize: '0.6rem', padding: '0.1rem 0.3rem' }}>1</span>
                </span>
                <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>OUTPUT</span>
                <span style={{ color: '#ffffff', borderBottom: '2px solid #7c3aed', paddingBottom: '4px', cursor: 'pointer' }}>
                  TERMINAL
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', color: 'var(--text-muted)' }}>
                <Plus size={14} style={{ cursor: 'pointer' }} />
                <Trash2 size={14} style={{ cursor: 'pointer' }} />
              </div>
            </div>

            {/* Terminal Console Output */}
            <div
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                fontFamily: 'var(--font-family-mono)',
                fontSize: '0.8rem',
                color: '#cbd5e1',
                overflowY: 'auto',
                lineHeight: '1.6',
              }}
            >
              <p style={{ color: '#94a3b8' }}>PS C:\dev\project-alpha&gt; npm start</p>
              <p style={{ color: '#94a3b8' }}>&gt; project-alpha@1.0.0 start</p>
              <p style={{ color: '#94a3b8' }}>&gt; node src/index.js</p>
              <br />
              <p><span style={{ color: '#06b6d4' }}>[INFO]</span> Connecting to database...</p>
              <p><span style={{ color: '#06b6d4' }}>[INFO]</span> Database connected successfully.</p>
              <p style={{ color: '#10b981' }}>Server running in development mode on port 5000</p>
            </div>
          </div>
        </div>

        {/* Column 3: Right AI Assistant Side Drawer (Exact Image 1) */}
        <div
          style={{
            width: '320px',
            background: '#0c101a',
            borderLeft: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* AI Header */}
          <div
            style={{
              padding: '0.85rem 1rem',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 700 }}>
              <Bot size={18} style={{ color: '#818cf8' }} />
              <span>AI Assistant</span>
            </div>
            <X size={16} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
          </div>

          {/* AI Main Body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Review Button */}
            <button
              onClick={handleRunReview}
              disabled={isReviewing}
              className="btn btn-purple-gradient"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              <Sparkles size={16} />
              <span>{isReviewing ? 'Reviewing Code...' : 'Review Current File'}</span>
            </button>

            {/* Review Summary Gauges */}
            <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
              <div
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.06em',
                  marginBottom: '0.85rem',
                  fontFamily: 'var(--font-family-mono)',
                }}
              >
                REVIEW SUMMARY
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {/* Code Quality */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Code Quality</span>
                    <span style={{ fontWeight: 700, fontFamily: 'var(--font-family-mono)' }}>{scores.quality}/100</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${scores.quality}%`, background: '#818cf8' }} />
                  </div>
                </div>

                {/* Security */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Security</span>
                    <span style={{ fontWeight: 700, fontFamily: 'var(--font-family-mono)', color: '#06b6d4' }}>{scores.security}/100</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${scores.security}%`, background: '#06b6d4' }} />
                  </div>
                </div>

                {/* Performance */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Performance</span>
                    <span style={{ fontWeight: 700, fontFamily: 'var(--font-family-mono)', color: '#f43f5e' }}>{scores.performance}/100</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${scores.performance}%`, background: '#f43f5e' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Findings List (Exact Image 1 Cards) */}
            <div>
              <div
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  letterSpacing: '0.06em',
                  marginBottom: '0.75rem',
                  fontFamily: 'var(--font-family-mono)',
                }}
              >
                FINDINGS (2)
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {/* Finding 1 */}
                <div
                  style={{
                    background: 'var(--bg-card)',
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.72rem', color: '#f59e0b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <AlertTriangle size={12} /> Medium Severity
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-family-mono)' }}>Ln 23</span>
                  </div>

                  <h5 style={{ fontSize: '0.85rem', marginBottom: '0.35rem', color: 'var(--text-primary)' }}>Generic error handling</h5>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                    Catch-all error handler at line 23 exposes stack trace in response. Consider sanitizing error output for production.
                  </p>
                </div>

                {/* Finding 2 */}
                <div
                  style={{
                    background: 'var(--bg-card)',
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.72rem', color: '#3b82f6', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Info size={12} /> Suggestion
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'var(--font-family-mono)' }}>Ln 7</span>
                  </div>

                  <h5 style={{ fontSize: '0.85rem', marginBottom: '0.35rem', color: 'var(--text-primary)' }}>Variable naming</h5>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '0.6rem' }}>
                    `app` is standard, consider naming your router instances more explicitly if the file grows.
                  </p>

                  {/* Code Diff Snippet Box */}
                  <div
                    style={{
                      background: '#070a12',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      fontFamily: 'var(--font-family-mono)',
                      fontSize: '0.7rem',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <p style={{ color: '#f43f5e', margin: 0 }}>- const app = express();</p>
                    <p style={{ color: '#10b981', margin: 0 }}>+ const serverApp = express();</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat Thread Messages */}
            {chatMessages.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {chatMessages.map((msg, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      background: msg.sender === 'user' ? 'var(--bg-input)' : 'rgba(124, 58, 237, 0.15)',
                      fontSize: '0.78rem',
                      alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Chat Input Form (Exact Image 1) */}
          <form
            onSubmit={handleSendChat}
            style={{
              padding: '0.75rem',
              borderTop: '1px solid var(--border-color)',
              background: '#090d16',
              position: 'relative',
            }}
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask AI about this code..."
              className="form-input"
              style={{
                fontSize: '0.78rem',
                paddingRight: '36px',
                height: '36px',
                background: '#121824',
              }}
            />
            <button
              type="submit"
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: 'var(--primary)',
                cursor: 'pointer',
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
