import type { RagRow, RagStatus, TrendDirection } from '../types';

interface RagTrackerTabProps {
  rag: RagRow[];
  onCellChange: (rowIndex: number, colIndex: number, value: string) => void;
  onAddRow: () => void;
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
];

const RAG_OPTIONS: RagStatus[] = ['N', 'G', 'A', 'R'];
const TREND_OPTIONS: TrendDirection[] = ['↑', '→', '↓'];

export function RagTrackerTab({
  rag,
  onCellChange,
  onAddRow,
}: RagTrackerTabProps) {
  return (
    <>
      <div className="wrap">
        <table>
          <thead>
            <tr>
              {HEADERS.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rag.map((row, i) => (
              <tr key={i}>
                {row.map((val, j) => {
                  if (j === 5) {
                    return (
                      <td key={j}>
                        <select
                          value={val}
                          onChange={(e) => onCellChange(i, j, e.target.value)}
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
                          value={val}
                          onChange={(e) => onCellChange(i, j, e.target.value)}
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
                        value={val}
                        onChange={(e) => onCellChange(i, j, e.target.value)}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="b" type="button" onClick={onAddRow}>
        + Add row
      </button>
    </>
  );
}
