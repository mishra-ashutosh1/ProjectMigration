interface KpiCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: 'default' | 'green' | 'amber' | 'red';
}

export function KpiCard({ label, value, sub, accent = 'default' }: KpiCardProps) {
  const borderColor =
    accent === 'green'
      ? 'var(--green)'
      : accent === 'amber'
        ? 'var(--amber)'
        : accent === 'red'
          ? 'var(--red)'
          : undefined;

  return (
    <div
      className="card"
      style={borderColor ? { borderTop: `3px solid ${borderColor}` } : undefined}
    >
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {sub && <div className="metric-sub">{sub}</div>}
    </div>
  );
}
