const CARDS = [
  { key: 'total', label: 'Total', cls: 'total' },
  { key: 'Pending', label: 'Pending', cls: 'pending' },
  { key: 'In Progress', label: 'In Progress', cls: 'progress' },
  { key: 'Completed', label: 'Completed', cls: 'done' },
];

export default function Dashboard({ stats }) {
  return (
    <div className="dashboard">
      {CARDS.map((c) => (
        <div key={c.key} className={`stat ${c.cls}`}>
          <span className="stat-value">{stats ? stats[c.key] : '–'}</span>
          <span className="stat-label">{c.label}</span>
        </div>
      ))}
    </div>
  );
}
