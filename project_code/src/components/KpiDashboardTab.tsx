import { KPIS } from '../data';
import { ragLabel, ragOf } from '../utils';

interface KpiDashboardTabProps {
  kp: number[];
  onChange: (index: number, value: number) => void;
}

export function KpiDashboardTab({ kp, onChange }: KpiDashboardTabProps) {
  return (
    <div className="wrap">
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
          {KPIS.map((k, i) => {
            const actual = kp[i] ?? k.defaultActual;
            const status = ragOf(actual, k.target, k.higherIsBetter, k.tolerance);
            return (
              <tr key={k.name}>
                <td>{k.category}</td>
                <td>{k.name}</td>
                <td>{k.target}</td>
                <td>{k.higherIsBetter ? 'Higher is better' : 'Lower is better'}</td>
                <td>±{k.tolerance}</td>
                <td>
                  <input
                    type="number"
                    step="any"
                    value={actual}
                    onChange={(e) => onChange(i, Number(e.target.value))}
                  />
                </td>
                <td>
                  <span className={`pill ${status}`}>{ragLabel(status)}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
