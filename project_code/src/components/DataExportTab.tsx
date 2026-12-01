import { useRef } from 'react';
import type { AppState } from '../types';
import { exportCSV, exportJSON } from '../utils';

interface DataExportTabProps {
  state: AppState;
  onImport: (file: File) => void;
  onReset: () => void;
}

export function DataExportTab({
  state,
  onImport,
  onReset,
}: DataExportTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <div className="card">
        <h3>Working data</h3>
        <p className="mu">
          Your checklist, KPI actuals, RAG tracker, RACI selections and
          business-case assumptions are stored locally in this browser. Clearing
          browser data or using another device will not retain the scenario
          unless you export it first.
        </p>
        <div className="toolbar">
          <button className="b" type="button" onClick={() => exportCSV(state)}>
            Export CSV
          </button>
          <button className="b" type="button" onClick={() => exportJSON(state)}>
            Export JSON
          </button>
          <button
            className="b"
            type="button"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>
          <button className="b" type="button" onClick={onReset}>
            Reset to sample data
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          style={{ display: 'none' }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onImport(file);
              e.target.value = '';
            }
          }}
        />
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <h3>Recommended governance use</h3>
        <ul>
          <li>Export a dated CSV before each steering review.</li>
          <li>Keep the JSON file as the recoverable working scenario.</li>
          <li>
            Use the business-case output to challenge savings, ramp-up and
            transition-cost assumptions.
          </li>
          <li>
            Retain baseline KPIs before migration so benefits can be evidenced
            after go-live.
          </li>
        </ul>
      </div>
    </>
  );
}
