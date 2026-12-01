import { RACI_ACTIVITIES, RACI_ROLES } from '../data';
import type { RaciValue } from '../types';
import { raciCheck } from '../utils';
import { RagPill } from './ui/RagPill';

interface RaciTabProps {
  raci: RaciValue[][];
  onCycle: (rowIndex: number, colIndex: number) => void;
}

function getRaciBadgeClass(val: RaciValue): string {
  switch (val) {
    case 'R':
      return 'raci-badge raci-R';
    case 'A':
      return 'raci-badge raci-A';
    case 'A/R':
      return 'raci-badge raci-AR';
    case 'C':
      return 'raci-badge raci-C';
    case 'I':
      return 'raci-badge raci-I';
    default:
      return 'raci-badge raci-none';
  }
}

export function RaciTab({ raci, onCycle }: RaciTabProps) {
  return (
    <>
      <div className="filter-bar">
        <div className="muted">
          Click any cell to cycle <strong>R → A → C → I → A/R → -</strong>.
          Each activity requires exactly one <strong>A</strong> and at least one{' '}
          <strong>R</strong>.
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Activity</th>
              {RACI_ROLES.map((role) => (
                <th key={role} style={{ textAlign: 'center' }}>
                  {role}
                </th>
              ))}
              <th>Validation</th>
            </tr>
          </thead>
          <tbody>
            {RACI_ACTIVITIES.map((item, i) => {
              const row = raci[i] ?? item.assignments;
              const status = raciCheck(row);
              return (
                <tr key={item.activity}>
                  <td style={{ fontWeight: 500 }}>{item.activity}</td>
                  {row.map((val, j) => (
                    <td
                      key={RACI_ROLES[j]}
                      className="raci-cell"
                      onClick={() => onCycle(i, j)}
                      title="Click to cycle RACI role"
                    >
                      <span className={getRaciBadgeClass(val)}>{val}</span>
                    </td>
                  ))}
                  <td>
                    <RagPill
                      status={status === 'OK' ? 'G' : 'R'}
                      label={status}
                    />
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
