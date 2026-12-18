export const STATUSES = ['Pending', 'In Progress', 'Completed'];
export const PRIORITIES = ['Low', 'Medium', 'High'];

export default function Filters({ filters, onChange, onReset }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });
  const active = filters.search || filters.status || filters.priority;

  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search by title…"
        value={filters.search}
        onChange={set('search')}
        aria-label="Search tasks by title"
      />
      <select value={filters.status} onChange={set('status')} aria-label="Filter by status">
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select value={filters.priority} onChange={set('priority')} aria-label="Filter by priority">
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
      </select>
      {active && <button className="btn ghost" onClick={onReset}>Clear</button>}
    </div>
  );
}
