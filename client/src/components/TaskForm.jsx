import { useState } from 'react';
import { STATUSES, PRIORITIES } from './Filters.jsx';

const toDateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

export default function TaskForm({ task, onSave, onCancel }) {
  const [values, setValues] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'Pending',
    priority: task?.priority || 'Medium',
    dueDate: toDateInput(task?.dueDate),
  });
  const [problem, setProblem] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!values.title.trim()) return setProblem('Title is required');
    setProblem('');
    setSaving(true);
    const ok = await onSave({ ...values, dueDate: values.dueDate || null });
    setSaving(false);
    if (ok && !task) {
      setValues({ title: '', description: '', status: 'Pending', priority: 'Medium', dueDate: '' });
    }
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{task ? 'Edit task' : 'New task'}</h2>

      <label>
        Title *
        <input value={values.title} onChange={set('title')} maxLength={120} placeholder="What needs doing?" />
      </label>
      {problem && <p className="field-error">{problem}</p>}

      <label>
        Description
        <textarea rows={3} value={values.description} onChange={set('description')} maxLength={1000} />
      </label>

      <div className="row">
        <label>
          Status
          <select value={values.status} onChange={set('status')}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>
          Priority
          <select value={values.priority} onChange={set('priority')}>
            {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
      </div>

      <label>
        Due date
        <input type="date" value={values.dueDate} onChange={set('dueDate')} />
      </label>

      <div className="row">
        <button className="btn primary" disabled={saving}>
          {saving ? 'Saving…' : task ? 'Update task' : 'Add task'}
        </button>
        {task && (
          <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
