// src/App.jsx
import React, { useState, useEffect } from 'react';
import { TaskList } from './Components/TaskList';
import { TaskForm } from './Components/TaskForm';
import { WorkflowVisualizer } from './Components/WorkflowVisualizer';
import { useTasks } from './hooks/useTasks';
import { VIEWS } from './data/contracts';
import { Layout } from './Components/Layout';
import './App.css';

export default function App() {
  const {
    tasks,
    loading,
    error,
    activeView,
    searchQuery,
    createTask,
    updateTaskStatus,
    setActiveView,
    setSearchQuery,
  } = useTasks();

  // now: 'start' | 'portal' | 'auth'
  const [currentView, setCurrentView] = useState('start');
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [authRole, setAuthRole] = useState('worker'); // 'admin' | 'worker'

  const [userRole, setUserRole] = useState(null); // 'admin' | 'worker' | null
  const [currentUser, setCurrentUser] = useState(null); // {name,email,role} | null
  const [registeredUsers, setRegisteredUsers] = useState([]);

  const [authError, setAuthError] = useState(null);
  const [authSuccess, setAuthSuccess] = useState(null);

  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');

  // ---------- PERSISTENCE ----------
  useEffect(() => {
    const savedRole = localStorage.getItem('userRole');
    if (savedRole === 'admin' || savedRole === 'worker') {
      setUserRole(savedRole);
    }

    const savedUsers = localStorage.getItem('registeredUsers');
    if (savedUsers) {
      try {
        const parsed = JSON.parse(savedUsers);
        if (Array.isArray(parsed)) {
          setRegisteredUsers(parsed);
        }
      } catch { }
    }

    const savedCurrentUser = localStorage.getItem('currentUser');
    if (savedCurrentUser) {
      try {
        const parsedUser = JSON.parse(savedCurrentUser);
        if (parsedUser && parsedUser.email && parsedUser.role) {
          setCurrentUser(parsedUser);
        }
      } catch { }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    if (userRole) {
      localStorage.setItem('userRole', userRole);
    } else {
      localStorage.removeItem('userRole');
    }
  }, [userRole]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  // ---------- DERIVED ----------
  const totalTasks = tasks.length;
  const inProgressCount = tasks.filter((t) => t.status === 'IN_PROGRESS').length;
  const completedCount = tasks.filter((t) => t.status === 'DONE').length;
  const pendingCount = totalTasks - completedCount;

  const roleLabel =
    userRole === 'admin' ? 'Admin' : userRole === 'worker' ? 'Worker' : 'Guest';

  // ---------- AUTH HELPERS ----------
  const openAuth = (mode, role) => {
    setCurrentView('auth');
    setAuthMode(mode);
    setAuthRole(role);
    setAuthError(null);
    setAuthSuccess(null);
    setAuthName('');
    setAuthEmail('');
    setAuthPassword('');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSuccess(null);

    if (authMode === 'register') {
      const email = authEmail.trim().toLowerCase();
      const exists = registeredUsers.some((u) => u.email === email);

      if (exists) {
        setAuthError('An account with this email already exists.');
        return;
      }

      const newUser = {
        role: authRole,
        email,
        password: authPassword,
        name: authName || (authRole === 'admin' ? 'Admin' : 'Worker'),
      };

      setRegisteredUsers((prev) => [...prev, newUser]);
      setAuthSuccess('Registration successful. You can now log in.');
      setAuthMode('login');
      setAuthPassword('');
      return;
    }

    if (authMode === 'login') {
      const email = authEmail.trim().toLowerCase();
      const found = registeredUsers.find(
        (u) =>
          u.role === authRole &&
          u.email === email &&
          u.password === authPassword
      );

      if (!found) {
        setAuthError('Invalid credentials for this role. Try again.');
        return;
      }

      setUserRole(found.role);
      setCurrentUser({
        name: found.name,
        email: found.email,
        role: found.role,
      });
      setCurrentView('portal');
      setAuthSuccess(null);
      setAuthPassword('');
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentUser(null);
    setAuthError(null);
    setAuthSuccess(null);
    setCurrentView('start');
  };

  // ---------- SMALL START PAGE ----------
  if (currentView === 'start') {
    return (
      <Layout>
        <div className="app start-app">
          <div className="start-card card">
            <h1>Task Workflow Portal</h1>
            <p className="subtitle">
              Welcome. Manage tasks with admin and worker roles.
            </p>
            <div className="start-actions">
              <button
                type="button"
                className="primary-btn"
                onClick={() => setCurrentView('portal')}
              >
                Continue to Dashboard
              </button>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => openAuth('login', 'worker')}
              >
                Login / Register
              </button>
            </div>
            <p className="demo-note small">
              You must login to actually view or manage tasks.
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  // ---------- AUTH VIEW ----------
  if (currentView === 'auth') {
    const isLogin = authMode === 'login';
    const title = isLogin
      ? `${authRole === 'admin' ? 'Admin' : 'Worker'} Login`
      : `${authRole === 'admin' ? 'Admin' : 'Worker'} Registration`;

    return (
      <Layout>
        <div className="app auth-app">
          <div className="auth-card card">
            <h2>{title}</h2>
            <p className="subtitle">
              {isLogin
                ? 'Sign in with your registered account.'
                : 'Create a simple demo account (kept in this browser).'}
            </p>

            <div className="auth-toggle">
              <button
                type="button"
                className={isLogin ? 'toggle-btn active' : 'toggle-btn'}
                onClick={() => setAuthMode('login')}
              >
                Login
              </button>
              <button
                type="button"
                className={!isLogin ? 'toggle-btn active' : 'toggle-btn'}
                onClick={() => setAuthMode('register')}
              >
                Register
              </button>
            </div>

            <div className="role-toggle">
              <button
                type="button"
                className={authRole === 'admin' ? 'role-btn active' : 'role-btn'}
                onClick={() => setAuthRole('admin')}
              >
                Admin
              </button>
              <button
                type="button"
                className={authRole === 'worker' ? 'role-btn active' : 'role-btn'}
                onClick={() => setAuthRole('worker')}
              >
                Worker
              </button>
            </div>

            {authError && <p className="auth-error">{authError}</p>}
            {authSuccess && <p className="auth-success">{authSuccess}</p>}

            <form className="auth-form" onSubmit={handleAuthSubmit}>
              {!isLogin && (
                <label>
                  Name
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Your name"
                  />
                </label>
              )}

              <label>
                Email
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  required
                  placeholder="At least 6 characters"
                  minLength={6}
                />
              </label>

              <div className="auth-actions">
                <button type="submit" className="primary-btn">
                  {isLogin ? 'Sign in' : 'Create account'}
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => setCurrentView('start')}
                >
                  Back
                </button>
              </div>
            </form>

            <p className="demo-note">
              Accounts and current user are stored in this browser (localStorage).
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  // ---------- MAIN PORTAL ----------
  return (
    <Layout>
      <div className="app">
        <header className="app-header card dashboard-header">
          <div className="header-main">
            <div className="header-title-block">
              <h1>Task Workflow Portal</h1>
              <p className="subtitle">
                Simple dashboard to create, track, and move tasks through each
                workflow step.
              </p>
              <p className="subtitle secondary">
                Logged in as{' '}
                <span className="role-highlight">
                  {currentUser?.role === 'admin'
                    ? 'Admin'
                    : currentUser?.role === 'worker'
                      ? 'Worker'
                      : roleLabel}
                </span>
                {currentUser?.name && (
                  <>
                    {' · '}
                    <span className="user-name-highlight">
                      {currentUser.name}
                    </span>
                  </>
                )}
              </p>

              {!userRole && (
                <p className="auth-error">
                  You must login or register before managing tasks.
                </p>
              )}

              {userRole && (
                <p className="auth-success inline">
                  Login successful. You can now manage tasks as{' '}
                  <span className="user-name-highlight">
                    {currentUser?.name || roleLabel}
                  </span>
                  .
                </p>
              )}
            </div>

            {!userRole ? (
              <div className="auth-buttons">
                <button
                  className="login-btn admin-btn"
                  type="button"
                  onClick={() => openAuth('login', 'admin')}
                >
                  Admin Login
                </button>
                <button
                  className="login-btn worker-btn"
                  type="button"
                  onClick={() => openAuth('login', 'worker')}
                >
                  Worker Login
                </button>
                <button
                  className="login-btn ghost"
                  type="button"
                  onClick={() => openAuth('register', 'worker')}
                >
                  Register
                </button>
              </div>
            ) : (
              <div className="user-info">
                <span className={`role-badge role-${userRole}`}>
                  {userRole.toUpperCase()}
                </span>
                {currentUser && (
                  <div className="user-extra">
                    <span className="user-name-highlight">
                      {currentUser.name}
                    </span>
                  </div>
                )}
                <button
                  className="logout-btn"
                  type="button"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          <div className="stat-row header-stats">
            <div className="stat-card">
              <div className="stat-label">Total Tasks</div>
              <div className="stat-value">{totalTasks}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">In Progress</div>
              <div className="stat-value">{inProgressCount}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Completed</div>
              <div className="stat-value">{completedCount}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Pending</div>
              <div className="stat-value">{pendingCount}</div>
            </div>
          </div>

          <nav className="app-nav">
            <button
              type="button"
              className={
                !userRole
                  ? 'nav-btn nav-btn-disabled'
                  : activeView === VIEWS.LIST
                    ? 'nav-btn active'
                    : 'nav-btn'
              }
              onClick={() => {
                if (!userRole) return;
                setActiveView(VIEWS.LIST);
              }}
              disabled={!userRole}
            >
              Task List
            </button>

            <button
              type="button"
              className={
                !userRole || userRole === 'worker'
                  ? 'nav-btn nav-btn-disabled'
                  : activeView === VIEWS.CREATE
                    ? 'nav-btn active'
                    : 'nav-btn'
              }
              onClick={() => {
                if (!userRole || userRole === 'worker') return;
                setActiveView(VIEWS.CREATE);
              }}
              disabled={!userRole || userRole === 'worker'}
            >
              New Task
            </button>

            <button
              type="button"
              className={
                !userRole
                  ? 'nav-btn nav-btn-disabled'
                  : activeView === VIEWS.WORKFLOW
                    ? 'nav-btn active'
                    : 'nav-btn'
              }
              onClick={() => {
                if (!userRole) return;
                setActiveView(VIEWS.WORKFLOW);
              }}
              disabled={!userRole}
            >
              Workflow Board
            </button>
          </nav>

          {userRole && (
            <div style={{ marginTop: '1rem', width: '100%', maxWidth: '300px' }}>
              <input
                type="text"
                placeholder="Search workflows & tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="global-search-input"
                style={{
                  width: '100%',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  outline: 'none'
                }}
              />
            </div>
          )}
        </header>

        <main className="app-main">
          {!userRole && (
            <p className="status-message">
              Please login or register to view and manage tasks.
            </p>
          )}

          {userRole && loading && (
            <p className="status-message">Loading tasks…</p>
          )}
          {userRole && error && !loading && (
            <p className="status-message error-message">{error}</p>
          )}

          {userRole === 'admin' &&
            !loading &&
            !error &&
            activeView === VIEWS.CREATE && <TaskForm onSubmit={createTask} />}

          {userRole &&
            !loading &&
            !error &&
            activeView === VIEWS.LIST && (
              <TaskList
                tasks={tasks}
                searchQuery={searchQuery}
                onStatusChange={updateTaskStatus}
                userRole={userRole}
              />
            )}

          {userRole &&
            !loading &&
            !error &&
            activeView === VIEWS.WORKFLOW && (
              <WorkflowVisualizer
                tasks={tasks}
                searchQuery={searchQuery}
                onStatusChange={updateTaskStatus}
                userRole={userRole}
              />
            )}
        </main>

      </div>
    </Layout>
  );
}