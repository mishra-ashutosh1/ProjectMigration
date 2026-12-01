import { useState } from 'react';
import { KPIS } from '../data';
import { ragOf } from '../utils';
import { RagPill } from './ui/RagPill';

interface KpiDashboardTabProps {
  kp: number[];
  onChange: (index: number, value: number) => void;
}

const CATEGORIES = [
  'All',
  ...Array.from(new Set(KPIS.map((k) => k.category))),
];

export function KpiDashboardTab({ kp, onChange }: KpiDashboardTabProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const counts = KPIS.reduce(
    (acc, k, i) => {
      const actual = kp[i] ?? k.defaultActual;
      const status = ragOf(actual, k.target, k.higherIsBetter, k.tolerance);
      acc[status] += 1;
      return acc;
    },
    { G: 0, A: 0, R: 0 }
  );

  const visibleKpis = KPIS.map((k, idx) => ({ k, idx })).filter(
    ({ k }) => selectedCategory === 'All' || k.category === selectedCategory
  );

  return (
    <>
      <div className="filter-bar">
        <div className="chip-group">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <RagPill status="G" label={`${counts.G} Green`} />
          <RagPill status="A" label={`${counts.A} Amber`} />
          <RagPill status="R" label={`${counts.R} Red`} />
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>KPI</th>
              <th>Target</th>
              <th>Rule</th>
              <th>Tolerance</th>
              <th>Actual</th>
              <th>RAG</th>
            </tr>
          </thead>
          <tbody>
            {visibleKpis.map(({ k, idx }) => {
              const actual = kp[idx] ?? k.defaultActual;
              const status = ragOf(
                actual,
                k.target,
                k.higherIsBetter,
                k.tolerance
              );
              return (
                <tr key={k.name}>
                  <td>
                    <span className="muted">{k.category}</span>
                  </td>
                  <td style={{ fontWeight: 500 }}>{k.name}</td>
                  <td className="mono-num">{k.target}</td>
                  <td className="muted">
                    {k.higherIsBetter ? 'Higher is better' : 'Lower is better'}
                  </td>
                  <td className="mono-num">±{k.tolerance}</td>
                  <td>
                    <input
                      className="input"
                      type="number"
                      step="any"
                      value={actual}
                      onChange={(e) => onChange(idx, Number(e.target.value))}
                    />
                  </td>
                  <td>
                    <RagPill status={status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
