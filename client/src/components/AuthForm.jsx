import { useState } from 'react';
import * as api from '../api/tasks.js';

export default function AuthForm({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value });
  const isLogin = mode === 'login';

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = isLogin
        ? await api.login(values.email, values.password)
        : await api.register(values);
      onAuth(data);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card form auth" onSubmit={submit}>
        <h1>TaskFlow</h1>
        <h2>{isLogin ? 'Log in' : 'Create your account'}</h2>

        {error && <div className="alert" role="alert">{error}</div>}

        {!isLogin && (
          <label>
            Name
            <input value={values.name} onChange={set('name')} required />
          </label>
        )}
        <label>
          Email
          <input type="email" value={values.email} onChange={set('email')} required />
        </label>
        <label>
          Password
          <input type="password" value={values.password} onChange={set('password')} minLength={6} required />
        </label>

        <button className="btn primary" disabled={busy}>
          {busy ? 'Please wait…' : isLogin ? 'Log in' : 'Sign up'}
        </button>

        <button
          type="button"
          className="btn ghost"
          onClick={() => { setMode(isLogin ? 'register' : 'login'); setError(''); }}
        >
          {isLogin ? "No account? Sign up" : 'Already have an account? Log in'}
        </button>
      </form>
    </div>
  );
}