import { useState } from 'react';
import { CHECKLIST } from '../data';
import { checklistProgress } from '../utils';
import { ProgressBar } from './ui/ProgressBar';

interface ChecklistTabProps {
  ck: Record<string, boolean>;
  onToggle: (key: string, checked: boolean) => void;
  onSetCategory: (category: string, count: number, checked: boolean) => void;
}

type ChecklistFilter = 'all' | 'pending' | 'done';

export function ChecklistTab({
  ck,
  onToggle,
  onSetCategory,
}: ChecklistTabProps) {
  const [filter, setFilter] = useState<ChecklistFilter>('all');
  const totalCount = Object.values(CHECKLIST).flat().length;
  const doneCount = Object.values(ck).filter(Boolean).length;
  const progress = checklistProgress(ck);

  return (
    <>
      <div className="card" style={{ marginBottom: 16 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 10,
          }}
        >
          <div>
            <h3 className="card-title" style={{ margin: 0 }}>
              Overall Pre-Move Readiness
            </h3>
            <span className="muted">
              {doneCount} of {totalCount} checks completed
            </span>
          </div>
          <div className="metric-value" style={{ margin: 0, fontSize: 24 }}>
            {progress}%
          </div>
        </div>
        <ProgressBar percent={progress} />
      </div>

      <div className="filter-bar">
        <div className="chip-group">
          <button
            type="button"
            className={`chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({totalCount})
          </button>
          <button
            type="button"
            className={`chip ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Remaining ({totalCount - doneCount})
          </button>
          <button
            type="button"
            className={`chip ${filter === 'done' ? 'active' : ''}`}
            onClick={() => setFilter('done')}
          >
            Completed ({doneCount})
          </button>
        </div>
      </div>

      <div className="grid-2">
        {Object.entries(CHECKLIST).map(([category, items]) => {
          const catDone = items.filter((_, idx) => Boolean(ck[`${category}${idx}`])).length;
          const visibleItems = items
            .map((item, idx) => ({ item, idx, checked: Boolean(ck[`${category}${idx}`]) }))
            .filter(({ checked }) => {
              if (filter === 'pending') return !checked;
              if (filter === 'done') return checked;
              return true;
            });

          if (visibleItems.length === 0) return null;

          const allChecked = catDone === items.length;

          return (
            <div className="card" key={category}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10,
                }}
              >
                <h4 className="card-title" style={{ margin: 0 }}>
                  {category}
                </h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="pill pill-N">
                    {catDone}/{items.length}
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() =>
                      onSetCategory(category, items.length, !allChecked)
                    }
                  >
                    {allChecked ? 'Clear' : 'Check all'}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {visibleItems.map(({ item, idx, checked }) => {
                  const key = `${category}${idx}`;
                  return (
                    <label
                      key={key}
                      className={`checklist-item ${checked ? 'done' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => onToggle(key, e.target.checked)}
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
