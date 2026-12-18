import { useCallback, useEffect, useState } from 'react';
import * as api from './api/tasks.js';
import AuthForm from './components/AuthForm.jsx';
import Dashboard from './components/Dashboard.jsx';
import Filters from './components/Filters.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

const EMPTY_FILTERS = { search: '', status: '', priority: '' };

function TaskBoard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [list, s] = await Promise.all([api.fetchTasks(filters), api.fetchStats()]);
      setTasks(list);
      setStats(s);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const run = async (action) => {
    try {
      await action();
      setError('');
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  const handleSave = async (values) => {
    const ok = await run(() =>
      editing ? api.updateTask(editing._id, values) : api.createTask(values)
    );
    if (ok) setEditing(null);
    return ok;
  };

  const handleDelete = (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    run(() => api.deleteTask(task._id));
  };

  const handleStatus = (task, status) => run(() => api.updateTask(task._id, { status }));

  return (
    <div className="app">
      <header className="app-header top">
        <div>
          <h1>TaskFlow</h1>
          <p>Hi {user.name}, here are your tasks</p>
        </div>
        <button className="btn" onClick={onLogout}>Log out</button>
      </header>

      {error && (
        <div className="alert" role="alert">
          {error}
          <button onClick={() => setError('')} aria-label="Dismiss">×</button>
        </div>
      )}

      <Dashboard stats={stats} />

      <main className="layout">
        <aside>
          <TaskForm
            key={editing?._id || 'new'}
            task={editing}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </aside>
        <section>
          <Filters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(EMPTY_FILTERS)}
          />
          <TaskList
            tasks={tasks}
            loading={loading}
            onEdit={setEditing}
            onDelete={handleDelete}
            onStatusChange={handleStatus}
          />
        </section>
      </main>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(!!api.getToken());

  // Restore the session if a token is saved.
  useEffect(() => {
    if (!api.getToken()) return;
    api.fetchMe()
      .then((d) => setUser(d.user))
      .catch(() => api.setToken(null))
      .finally(() => setChecking(false));
  }, []);

  // The API layer fires this when the token expires.
  useEffect(() => {
    const onLogout = () => setUser(null);
    window.addEventListener('taskflow:logout', onLogout);
    return () => window.removeEventListener('taskflow:logout', onLogout);
  }, []);

  const handleAuth = ({ token, user }) => {
    api.setToken(token);
    setUser(user);
  };

  const logout = () => {
    api.setToken(null);
    setUser(null);
  };

  if (checking) return <p className="empty">Loading…</p>;
  if (!user) return <AuthForm onAuth={handleAuth} />;
  return <TaskBoard user={user} onLogout={logout} />;
}