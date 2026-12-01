import { useState } from 'react';
import type { FormulaDef } from '../types';
import { formatNumber } from '../utils';

const FORMULAS: FormulaDef[] = [
  {
    id: 'sla',
    title: 'SLA compliance %',
    formula: 'Within SLA / Total completed',
    fields: [
      { label: 'Within SLA', defaultValue: 9420 },
      { label: 'Total completed', defaultValue: 9800 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber((v[0] / v[1]) * 100)}%` : '-'),
  },
  {
    id: 'tat',
    title: 'Average TAT (hrs)',
    formula: 'Total elapsed hours / Items',
    fields: [
      { label: 'Elapsed hours', defaultValue: 7350 },
      { label: 'Items', defaultValue: 9800 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber(v[0] / v[1])} hrs` : '-'),
  },
  {
    id: 'fte',
    title: 'FTE required',
    formula: '(Volume × AHT) / Productive hours',
    fields: [
      { label: 'Annual volume', defaultValue: 120000 },
      { label: 'AHT hours', defaultValue: 0.25 },
      { label: 'Productive hours per FTE', defaultValue: 1401.6 },
    ],
    compute: (v) =>
      v[2] > 0 ? `${formatNumber((v[0] * v[1]) / v[2])} FTE` : '-',
  },
  {
    id: 'accuracy',
    title: 'Accuracy %',
    formula: 'Error-free / Checked',
    fields: [
      { label: 'Error-free', defaultValue: 980 },
      { label: 'Checked', defaultValue: 1000 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber((v[0] / v[1]) * 100)}%` : '-'),
  },
  {
    id: 'payback',
    title: 'Payback (months)',
    formula: 'Transition cost / Monthly net saving',
    fields: [
      { label: 'Transition cost', defaultValue: 900000 },
      { label: 'Monthly net saving', defaultValue: 60000 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber(v[0] / v[1])} months` : '-'),
  },
];

export function FormulaLabTab() {
  const [values, setValues] = useState<Record<string, number[]>>(() =>
    Object.fromEntries(
      FORMULAS.map((f) => [f.id, f.fields.map((field) => field.defaultValue)])
    )
  );

  const handleChange = (id: string, fieldIdx: number, raw: string) => {
    const num = Number(raw);
    setValues((prev) => ({
      ...prev,
      [id]: prev[id].map((val, i) => (i === fieldIdx ? num : val)),
    }));
  };

  return (
    <>
      {FORMULAS.map((formula) => {
        const currentValues = values[formula.id];
        return (
          <div className="card" style={{ margin: '8px 0' }} key={formula.id}>
            <h3>{formula.title}</h3>
            <div className="mu">{formula.formula}</div>
            {formula.fields.map((field, j) => (
              <label key={field.label}>
                {field.label}
                <input
                  type="number"
                  step="any"
                  value={currentValues[j]}
                  onChange={(e) => handleChange(formula.id, j, e.target.value)}
                />
              </label>
            ))}
            <div className="res">{formula.compute(currentValues)}</div>
          </div>
        );
      })}
    </>
  );
}
