import type { BusinessCaseInputs } from '../types';
import { calculateBusinessCase, formatMoney, formatNumber } from '../utils';
import { KpiCard } from './ui/KpiCard';

interface BusinessCaseTabProps {
  bc: BusinessCaseInputs;
  onChange: (key: keyof BusinessCaseInputs, value: number) => void;
}

const INPUT_GROUPS: {
  title: string;
  fields: [keyof BusinessCaseInputs, string][];
}[] = [
  {
    title: 'Volume & Capacity',
    fields: [
      ['volume', 'Annual volume'],
      ['aht', 'AHT (hours per item)'],
      ['workingDays', 'Working days per year'],
      ['leave', 'Leave days per FTE'],
      ['holidays', 'Public holidays per year'],
      ['training', 'Training days per FTE'],
      ['hoursPerDay', 'Productive hours per day'],
      ['utilization', 'Utilization %'],
      ['buffer', 'Capacity buffer %'],
    ],
  },
  {
    title: 'Cost & Transition',
    fields: [
      ['currentFteCost', 'Current fully loaded cost per FTE'],
      ['targetFteCost', 'Target fully loaded cost per FTE'],
      ['transitionCost', 'One-time transition cost'],
      ['dualRunMonths', 'Dual-run / transition months'],
      ['rampup', 'Ramp-up productivity % during transition'],
      ['attritionUplift', 'Target attrition / delivery uplift %'],
      ['horizonMonths', 'Analysis horizon (months)'],
    ],
  },
];

function PaybackChart({
  rows,
  transitionCost,
}: {
  rows: [number, number, number][];
  transitionCost: number;
}) {
  if (rows.length === 0) return null;

  const width = 760;
  const height = 220;
  const pad = { top: 20, right: 20, bottom: 28, left: 68 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const values = rows.map((r) => r[2]);
  const minVal = Math.min(0, ...values);
  const maxVal = Math.max(transitionCost, ...values, 1);
  const span = maxVal - minVal || 1;

  const xOf = (idx: number) =>
    pad.left + (rows.length === 1 ? plotW / 2 : (idx / (rows.length - 1)) * plotW);
  const yOf = (val: number) => pad.top + ((maxVal - val) / span) * plotH;

  const linePath = rows
    .map((r, i) => `${i === 0 ? 'M' : 'L'} ${xOf(i).toFixed(1)} ${yOf(r[2]).toFixed(1)}`)
    .join(' ');
  const zeroY = yOf(0);
  const targetY = yOf(transitionCost);

  return (
    <div className="card" style={{ marginTop: 14 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 8,
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <h4 className="card-title" style={{ margin: 0 }}>
          Cumulative Net Saving vs Transition Cost
        </h4>
        <div className="muted" style={{ fontSize: 12 }}>
          Dashed line: Transition cost ({formatMoney(transitionCost)})
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label="Cumulative net saving chart"
      >
        {/* Zero line */}
        <line
          x1={pad.left}
          y1={zeroY}
          x2={width - pad.right}
          y2={zeroY}
          stroke="var(--bd-strong)"
          strokeWidth="1"
        />

        {/* Transition cost breakeven line */}
        <line
          x1={pad.left}
          y1={targetY}
          x2={width - pad.right}
          y2={targetY}
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />

        {/* Cumulative curve */}
        <path
          d={linePath}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Points */}
        {rows.map((r, i) => (
          <circle
            key={r[0]}
            cx={xOf(i)}
            cy={yOf(r[2])}
            r="3"
            fill={r[2] >= transitionCost ? 'var(--green)' : 'var(--primary)'}
          />
        ))}

        {/* Axis labels */}
        <text
          x={pad.left - 8}
          y={pad.top + 4}
          textAnchor="end"
          fontSize="10"
          fill="var(--tx-muted)"
          fontFamily="var(--font-mono)"
        >
          {formatMoney(maxVal)}
        </text>
        <text
          x={pad.left - 8}
          y={zeroY + 3}
          textAnchor="end"
          fontSize="10"
          fill="var(--tx-muted)"
          fontFamily="var(--font-mono)"
        >
          ₹0
        </text>
        <text
          x={pad.left}
          y={height - 6}
          textAnchor="start"
          fontSize="10"
          fill="var(--tx-muted)"
          fontFamily="var(--font-mono)"
        >
          M1
        </text>
        <text
          x={width - pad.right}
          y={height - 6}
          textAnchor="end"
          fontSize="10"
          fill="var(--tx-muted)"
          fontFamily="var(--font-mono)"
        >
          M{rows[rows.length - 1][0]}
        </text>
      </svg>
    </div>
  );
}

export function BusinessCaseTab({ bc, onChange }: BusinessCaseTabProps) {
  const result = calculateBusinessCase(bc);
  const savingPct =
    result.currentAnnual > 0
      ? (result.annualSaving / result.currentAnnual) * 100
      : 0;

  return (
    <>
      <div className="grid-kpi">
        <KpiCard
          label="Current-State Annual Cost"
          value={formatMoney(result.currentAnnual)}
          sub={`${result.c.planned} FTE before buffer`}
        />
        <KpiCard
          label="Target-State Annual Cost"
          value={formatMoney(result.targetAnnual)}
          sub={`${result.c.buffered} FTE including buffer`}
        />
        <KpiCard
          label="Annual Gross Saving"
          value={formatMoney(result.annualSaving)}
          sub={`${formatNumber(savingPct)}% of current cost`}
          accent="green"
        />
        <KpiCard
          label="Payback"
          value={result.breakeven ? `${result.breakeven} months` : 'Not within horizon'}
          sub="Cumulative net saving ≥ transition cost"
          accent={result.breakeven ? 'green' : 'red'}
        />
      </div>

      <PaybackChart rows={result.rows} transitionCost={bc.transitionCost} />

      <h3 className="section-heading">Model Assumptions</h3>
      <div className="grid-2">
        {INPUT_GROUPS.map((group) => (
          <div className="card" key={group.title}>
            <h4 className="card-title" style={{ marginBottom: 12 }}>
              {group.title}
            </h4>
            <div className="grid-2" style={{ gap: 10 }}>
              {group.fields.map(([key, label]) => (
                <div key={key}>
                  <label className="field-label">{label}</label>
                  <input
                    className="input"
                    type="number"
                    step="any"
                    value={bc[key]}
                    onChange={(e) => onChange(key, Number(e.target.value))}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h3 className="section-heading">Monthly Transition View</h3>
      <div className="table-wrap">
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
                <td className="mono-num">Month {month}</td>
                <td className="mono-num">{formatMoney(saving)}</td>
                <td className="mono-num" style={{ fontWeight: 600 }}>
                  {formatMoney(cumulative)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h4 className="card-title">Interpretation</h4>
        <p className="muted" style={{ margin: 0 }}>
          A positive business case requires the target-state annual cost,
          transition cost, ramp-up productivity and attrition assumptions to
          remain within the approved tolerance. Use this as a decision-support
          model, not as a substitute for finance and compliance sign-off.
        </p>
      </div>
    </>
  );
}
