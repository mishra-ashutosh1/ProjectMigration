import { RACI_ACTIVITIES, RACI_ROLES } from '../data';
import type { RaciValue } from '../types';
import { raciCheck } from '../utils';

interface RaciTabProps {
  raci: RaciValue[][];
  onCycle: (rowIndex: number, colIndex: number) => void;
}

export function RaciTab({ raci, onCycle }: RaciTabProps) {
  return (
    <>
      <div className="mu">
        Click a cell to cycle R → A → C → I → A/R → -. Exactly one A and at least
        one R are required per activity.
      </div>
      <div className="wrap" style={{ marginTop: 10 }}>
        <table>
          <thead>
            <tr>
              <th>Activity</th>
              {RACI_ROLES.map((role) => (
                <th key={role}>{role}</th>
              ))}
              <th>Check</th>
            </tr>
          </thead>
          <tbody>
            {RACI_ACTIVITIES.map((item, i) => {
              const row = raci[i] ?? item.assignments;
              return (
                <tr key={item.activity}>
                  <td>{item.activity}</td>
                  {row.map((val, j) => (
                    <td
                      key={RACI_ROLES[j]}
                      className="rc"
                      onClick={() => onCycle(i, j)}
                    >
                      {val}
                    </td>
                  ))}
                  <td>{raciCheck(row)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
