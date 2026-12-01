import type { AppState } from '../types';
import { calculateBusinessCase, checklistProgress, formatMoney } from '../utils';

interface OverviewTabProps {
  state: AppState;
}

export function OverviewTab({ state }: OverviewTabProps) {
  const bc = calculateBusinessCase(state.bc);
  const progress = checklistProgress(state.ck);

  return (
    <>
      <div className="grid">
        <div className="card">
          <div className="mu">Phases</div>
          <div className="big">8</div>
        </div>
        <div className="card">
          <div className="mu">Checklist complete</div>
          <div className="big">{progress}%</div>
        </div>
        <div className="card">
          <div className="mu">Annual saving potential</div>
          <div className="big">{formatMoney(bc.annualSaving)}</div>
        </div>
        <div className="card">
          <div className="mu">Payback</div>
          <div className="big">
            {bc.breakeven ? `${bc.breakeven} months` : 'Not within horizon'}
          </div>
        </div>
      </div>

      <h2>Migration model</h2>
      <div className="grid">
        <div className="card">
          <h3>Offshoring</h3>
          Moving work to a lower-cost location.
        </div>
        <div className="card">
          <h3>Onshoring</h3>
          Moving work to the home country or a higher-cost region.
        </div>
        <div className="card">
          <h3>Reshoring</h3>
          Returning previously relocated work.
        </div>
      </div>

      <h2>How to use</h2>
      <div className="card">
        <ul>
          <li>Complete the pre-move checklist; entries save automatically in this browser.</li>
          <li>Use the Business Case tab to test volumes, cost, ramp-up and transition assumptions.</li>
          <li>Update KPI actuals and RAG tracker weekly; export the result for governance reviews.</li>
          <li>Use Data &amp; Export to save, restore, export or reset your working scenario.</li>
        </ul>
      </div>
    </>
  );
}
