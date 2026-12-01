import { useRef, useState } from 'react';
import type { AppState } from '../types';
import { exportCSV, exportJSON } from '../utils';

interface DataExportTabProps {
  state: AppState;
  onImport: (rawJson: string) => { ok: boolean; error?: string };
  onReset: () => void;
}

export function DataExportTab({
  state,
  onImport,
  onReset,
}: DataExportTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [banner, setBanner] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleFileChange = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = onImport(String(reader.result ?? ''));
      if (result.ok) {
        setBanner({
          type: 'success',
          message: `Imported scenario from "${file.name}".`,
        });
      } else {
        setBanner({
          type: 'error',
          message: result.error ?? 'Failed to import scenario.',
        });
      }
    };
    reader.readAsText(file);
  };

  return (
    <>
      {banner && (
        <div
          className={`banner ${
            banner.type === 'success' ? 'banner-success' : 'banner-error'
          }`}
        >
          <span>{banner.message}</span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setBanner(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="card">
        <h3 className="card-title">Working Data &amp; Scenarios</h3>
        <p className="muted">
          Your checklist, KPI actuals, RAG tracker, RACI selections and
          business-case assumptions are stored locally in this browser. Export a
          JSON snapshot to back up or share a scenario across devices.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => {
              exportCSV(state);
              setBanner({
                type: 'success',
                message: 'Exported KPI & RAG dashboard to CSV.',
              });
            }}
          >
            Export CSV
          </button>
          <button
            className="btn"
            type="button"
            onClick={() => {
              exportJSON(state);
              setBanner({
                type: 'success',
                message: 'Exported scenario state to JSON.',
              });
            }}
          >
            Export JSON
          </button>
          <button
            className="btn"
            type="button"
            onClick={() => fileInputRef.current?.click()}
          >
            Import JSON
          </button>

          {!confirmReset ? (
            <button
              className="btn btn-danger"
              type="button"
              onClick={() => setConfirmReset(true)}
            >
              Reset to sample data
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                className="btn btn-danger"
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                  setBanner({
                    type: 'success',
                    message: 'Scenario reset to sample defaults.',
                  });
                }}
              >
                Confirm reset
              </button>
              <button
                className="btn"
                type="button"
                onClick={() => setConfirmReset(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          style={{ display: 'none' }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              handleFileChange(file);
              e.target.value = '';
            }
          }}
        />
      </div>

      <div className="card" style={{ marginTop: 14 }}>
        <h3 className="card-title">Recommended Governance Use</h3>
        <ul style={{ margin: '8px 0 0', paddingLeft: 18 }}>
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
