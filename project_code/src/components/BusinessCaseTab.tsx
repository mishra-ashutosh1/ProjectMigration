import type { BusinessCaseInputs } from '../types';
import { calculateBusinessCase, formatMoney, formatNumber } from '../utils';

interface BusinessCaseTabProps {
  bc: BusinessCaseInputs;
  onChange: (key: keyof BusinessCaseInputs, value: number) => void;
}

const INPUT_FIELDS: [keyof BusinessCaseInputs, string][] = [
  ['volume', 'Annual volume'],
  ['aht', 'AHT (hours per item)'],
  ['workingDays', 'Working days per year'],
  ['leave', 'Leave days per FTE'],
  ['holidays', 'Public holidays per year'],
  ['training', 'Training days per FTE'],
  ['hoursPerDay', 'Productive hours per day'],
  ['utilization', 'Utilization %'],
  ['buffer', 'Capacity buffer %'],
  ['currentFteCost', 'Current fully loaded cost per FTE'],
  ['targetFteCost', 'Target fully loaded cost per FTE'],
  ['transitionCost', 'One-time transition cost'],
  ['dualRunMonths', 'Dual-run / transition months'],
  ['rampup', 'Ramp-up productivity % during transition'],
  ['attritionUplift', 'Target attrition / delivery uplift %'],
  ['horizonMonths', 'Analysis horizon (months)'],
];

export function BusinessCaseTab({ bc, onChange }: BusinessCaseTabProps) {
  const result = calculateBusinessCase(bc);
  const savingPct =
    result.currentAnnual > 0
      ? (result.annualSaving / result.currentAnnual) * 100
      : 0;

  return (
    <>
      <div className="grid">
        <div className="card">
          <h3>Current-state annual cost</h3>
          <div className="big">{formatMoney(result.currentAnnual)}</div>
          <div className="mu">{result.c.planned} FTE before buffer</div>
        </div>
        <div className="card">
          <h3>Target-state annual cost</h3>
          <div className="big">{formatMoney(result.targetAnnual)}</div>
          <div className="mu">{result.c.buffered} FTE including capacity buffer</div>
        </div>
        <div className="card">
          <h3>Annual gross saving</h3>
          <div className="big">{formatMoney(result.annualSaving)}</div>
          <div className="mu">{formatNumber(savingPct)}% of current cost</div>
        </div>
        <div className="card">
          <h3>Payback</h3>
          <div className="big">
            {result.breakeven
              ? `${result.breakeven} months`
              : 'Not within horizon'}
          </div>
          <div className="mu">Cumulative net saving reaches transition cost</div>
        </div>
      </div>

      <h2>Assumptions</h2>
      <div className="grid">
        {INPUT_FIELDS.map(([key, label]) => (
          <div className="card" key={key}>
            <label>
              {label}
              <input
                type="number"
                step="any"
                value={bc[key]}
                onChange={(e) => onChange(key, Number(e.target.value))}
              />
            </label>
          </div>
        ))}
      </div>

      <h2>Monthly transition view</h2>
      <div className="wrap">
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th>Net saving</th>
              <th>Cumulative net saving</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map(([month, saving, cumulative]) => (
              <tr key={month}>
                <td>{month}</td>
                <td>{formatMoney(saving)}</td>
                <td>{formatMoney(cumulative)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <b>Interpretation</b>
        <p className="mu">
          A positive business case requires the target-state annual cost,
          transition cost, ramp-up productivity and attrition assumptions to
          remain within the approved tolerance. Use this as a decision-support
          model, not as a substitute for finance and compliance sign-off.
        </p>
      </div>
    </>
  );
}
