import { useState } from 'react';
import type { RagRow, RagStatus, TrendDirection } from '../types';
import { RagPill } from './ui/RagPill';

interface RagTrackerTabProps {
  rag: RagRow[];
  onCellChange: (rowIndex: number, colIndex: number, value: string) => void;
  onAddRow: () => void;
  onDeleteRow: (rowIndex: number) => void;
}

const HEADERS = [
  'Workstream',
  'Milestone',
  'Owner',
  'Due date',
  '% complete',
  'RAG',
  'Trend',
  'Issue / risk',
  'Mitigation',
  'Next action',
  'Last updated',
  '',
];

const RAG_OPTIONS: RagStatus[] = ['N', 'G', 'A', 'R'];
const TREND_OPTIONS: TrendDirection[] = ['↑', '→', '↓'];

export function RagTrackerTab({
  rag,
  onCellChange,
  onAddRow,
  onDeleteRow,
}: RagTrackerTabProps) {
  const [filterRag, setFilterRag] = useState<'ALL' | RagStatus>('ALL');

  const counts = rag.reduce(
    (acc, row) => {
      acc[row[5]] = (acc[row[5]] ?? 0) + 1;
      return acc;
    },
    { G: 0, A: 0, R: 0, N: 0 } as Record<RagStatus, number>
  );

  const visibleRows = rag
    .map((row, idx) => ({ row, idx }))
    .filter(({ row }) => filterRag === 'ALL' || row[5] === filterRag);

  return (
    <>
      <div className="filter-bar">
        <div className="chip-group">
          <button
            type="button"
            className={`chip ${filterRag === 'ALL' ? 'active' : ''}`}
            onClick={() => setFilterRag('ALL')}
          >
            All ({rag.length})
          </button>
          {(['G', 'A', 'R', 'N'] as RagStatus[]).map((status) => (
            <button
              key={status}
              type="button"
              className={`chip ${filterRag === status ? 'active' : ''}`}
              onClick={() => setFilterRag(status)}
            >
              {status} ({counts[status]})
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <RagPill status="G" label={`${counts.G}`} />
          <RagPill status="A" label={`${counts.A}`} />
          <RagPill status="R" label={`${counts.R}`} />
          <RagPill status="N" label={`${counts.N}`} />
          <button className="btn btn-primary btn-sm" type="button" onClick={onAddRow}>
            + Add row
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {HEADERS.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map(({ row, idx }) => (
              <tr key={idx}>
                {row.map((val, j) => {
                  if (j === 5) {
                    return (
                      <td key={j}>
                        <select
                          className="select"
                          value={val}
                          onChange={(e) => onCellChange(idx, j, e.target.value)}
                        >
                          {RAG_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                    );
                  }
                  if (j === 6) {
                    return (
                      <td key={j}>
                        <select
                          className="select"
                          value={val}
                          onChange={(e) => onCellChange(idx, j, e.target.value)}
                        >
                          {TREND_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                    );
                  }
                  return (
                    <td key={j}>
                      <input
                        className="input"
                        value={val}
                        onChange={(e) => onCellChange(idx, j, e.target.value)}
                      />
                    </td>
                  );
                })}
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    title="Delete row"
                    onClick={() => onDeleteRow(idx)}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
