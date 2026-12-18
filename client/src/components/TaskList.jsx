import { STATUSES } from './Filters.jsx';

const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');
const fmt = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

function TaskItem({ task, onEdit, onDelete, onStatusChange }) {
  const overdue =
    task.dueDate && task.status !== 'Completed' && new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <li className={`card task ${task.status === 'Completed' ? 'is-done' : ''}`}>
      <div className="task-main">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="meta">
          <span className={`badge prio-${slug(task.priority)}`}>{task.priority}</span>
          {task.dueDate && (
            <span className={`due ${overdue ? 'overdue' : ''}`}>
              Due {fmt(task.dueDate)}{overdue ? ' (overdue)' : ''}
            </span>
          )}
        </div>
      </div>
      <div className="task-actions">
        <select
          className={`status status-${slug(task.status)}`}
          value={task.status}
          onChange={(e) => onStatusChange(task, e.target.value)}
          aria-label={`Status of ${task.title}`}
        >
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn small" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn small danger" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </li>
  );
}

export default function TaskList({ tasks, loading, ...handlers }) {
  if (loading) return <p className="empty">Loading tasks…</p>;
  if (tasks.length === 0) return <p className="empty">No tasks found. Add one to get started.</p>;
  return (
    <ul className="tasks">
      {tasks.map((t) => <TaskItem key={t._id} task={t} {...handlers} />)}
    </ul>
  );
}
