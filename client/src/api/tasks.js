const BASE = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'taskflow_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) =>
  t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY);

async function request(path, options = {}) {
  const token = getToken();
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Expired or invalid token: log the user out.
    if (res.status === 401 && token) {
      setToken(null);
      window.dispatchEvent(new Event('taskflow:logout'));
    }
    const detail = data.errors ? `: ${data.errors.join(', ')}` : '';
    throw new Error((data.message || `Request failed (${res.status})`) + detail);
  }
  return data;
}

// Auth
export const register = ({ name, email, password }) =>
  request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
export const login = (email, password) =>
  request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
export const fetchMe = () => request('/auth/me');

// Tasks
export const fetchTasks = ({ status, priority, search } = {}) => {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (priority) params.set('priority', priority);
  if (search) params.set('search', search);
  const qs = params.toString();
  return request(`/tasks${qs ? `?${qs}` : ''}`);
};

export const fetchStats = () => request('/tasks/stats');
export const createTask = (task) => request('/tasks', { method: 'POST', body: JSON.stringify(task) });
export const updateTask = (id, changes) =>
  request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(changes) });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });