import { useState } from 'react';
import { PHASES } from '../data';

export function PhaseRoadmapTab() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>(() =>
    Object.fromEntries(PHASES.map((_, i) => [i, i === 0]))
  );

  const allExpanded = PHASES.every((_, i) => expanded[i]);

  const toggleAll = () => {
    const next = !allExpanded;
    setExpanded(Object.fromEntries(PHASES.map((_, i) => [i, next])));
  };

  const toggleOne = (idx: number) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <>
      <div className="filter-bar">
        <div className="muted">
          8 structured phases from initial assessment to steady-state BAU.
        </div>
        <button className="btn btn-sm" type="button" onClick={toggleAll}>
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {PHASES.map((phase, idx) => {
          const isOpen = Boolean(expanded[idx]);
          return (
            <div className="phase-card" key={phase.title}>
              <button
                type="button"
                className="phase-header"
                onClick={() => toggleOne(idx)}
                aria-expanded={isOpen}
              >
                <div>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>
                    {phase.title}
                  </span>
                  <span
                    className="pill pill-N"
                    style={{ marginLeft: 10, verticalAlign: 'middle' }}
                  >
                    {phase.duration}
                  </span>
                </div>
                <span className="muted" style={{ fontSize: 12 }}>
                  {isOpen ? 'Hide details ▲' : 'Show details ▼'}
                </span>
              </button>

              {isOpen && (
                <div className="phase-body">
                  <div
                    style={{
                      marginTop: 12,
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-subtle)',
                      fontSize: 13,
                    }}
                  >
                    <strong>Exit gate:</strong> {phase.exitGate}
                  </div>
                  <ul>
                    {phase.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
