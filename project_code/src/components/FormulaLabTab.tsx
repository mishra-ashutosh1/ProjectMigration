import { useState } from 'react';
import type { FormulaDef } from '../types';
import { formatNumber } from '../utils';

const FORMULAS: FormulaDef[] = [
  {
    id: 'sla',
    title: 'SLA compliance %',
    formula: 'Within SLA ÷ Total completed × 100',
    fields: [
      { label: 'Within SLA', defaultValue: 9420 },
      { label: 'Total completed', defaultValue: 9800 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber((v[0] / v[1]) * 100)}%` : '-'),
  },
  {
    id: 'tat',
    title: 'Average TAT (hrs)',
    formula: 'Total elapsed hours ÷ Items',
    fields: [
      { label: 'Elapsed hours', defaultValue: 7350 },
      { label: 'Items', defaultValue: 9800 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber(v[0] / v[1])} hrs` : '-'),
  },
  {
    id: 'fte',
    title: 'FTE required',
    formula: '(Volume × AHT) ÷ Productive hours',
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
    formula: 'Error-free ÷ Checked × 100',
    fields: [
      { label: 'Error-free', defaultValue: 980 },
      { label: 'Checked', defaultValue: 1000 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber((v[0] / v[1]) * 100)}%` : '-'),
  },
  {
    id: 'payback',
    title: 'Payback (months)',
    formula: 'Transition cost ÷ Monthly net saving',
    fields: [
      { label: 'Transition cost', defaultValue: 900000 },
      { label: 'Monthly net saving', defaultValue: 60000 },
    ],
    compute: (v) => (v[1] > 0 ? `${formatNumber(v[0] / v[1])} months` : '-'),
  },
];

function getInitialFormulaValues(): Record<string, number[]> {
  return Object.fromEntries(
    FORMULAS.map((f) => [f.id, f.fields.map((field) => field.defaultValue)])
  );
}

export function FormulaLabTab() {
  const [values, setValues] = useState<Record<string, number[]>>(
    getInitialFormulaValues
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
      <div className="filter-bar">
        <div className="muted">
          Quick standalone calculators for SLA, TAT, FTE sizing, quality, and
          payback.
        </div>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => setValues(getInitialFormulaValues())}
        >
          Reset examples
        </button>
      </div>

      <div className="grid-2">
        {FORMULAS.map((formula) => {
          const currentValues = values[formula.id];
          return (
            <div className="card" key={formula.id}>
              <h3 className="card-title">{formula.title}</h3>
              <div className="muted" style={{ marginBottom: 10 }}>
                {formula.formula}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {formula.fields.map((field, j) => (
                  <div key={field.label}>
                    <label className="field-label">{field.label}</label>
                    <input
                      className="input"
                      type="number"
                      step="any"
                      value={currentValues[j]}
                      onChange={(e) => handleChange(formula.id, j, e.target.value)}
                    />
                  </div>
                ))}
              </div>
              <div className="formula-result">
                {formula.compute(currentValues)}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
