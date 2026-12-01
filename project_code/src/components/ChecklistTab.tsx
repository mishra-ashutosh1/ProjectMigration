import { CHECKLIST } from '../data';
import { checklistProgress } from '../utils';

interface ChecklistTabProps {
  ck: Record<string, boolean>;
  onToggle: (key: string, checked: boolean) => void;
}

export function ChecklistTab({ ck, onToggle }: ChecklistTabProps) {
  const progress = checklistProgress(ck);

  return (
    <>
      <div className="card">
        <b>Progress: {progress}%</b>
        <div className="bar">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid" style={{ marginTop: 12 }}>
        {Object.entries(CHECKLIST).map(([category, items]) => (
          <div className="card chk" key={category}>
            <h3>{category}</h3>
            {items.map((item, idx) => {
              const key = `${category}${idx}`;
              return (
                <label key={key}>
                  <input
                    type="checkbox"
                    checked={Boolean(ck[key])}
                    onChange={(e) => onToggle(key, e.target.checked)}
                  />
                  {item}
                </label>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}
