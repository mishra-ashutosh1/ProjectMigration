import { KPIS, PHASES } from '../data';
import type { AppState } from '../types';
import {
  calculateBusinessCase,
  checklistProgress,
  formatMoney,
  ragOf,
} from '../utils';
import { KpiCard } from './ui/KpiCard';
import { ProgressBar } from './ui/ProgressBar';
import { RagPill } from './ui/RagPill';

interface OverviewTabProps {
  state: AppState;
  onNavigate: (tabIndex: number) => void;
}

export function OverviewTab({ state, onNavigate }: OverviewTabProps) {
  const bc = calculateBusinessCase(state.bc);
  const progress = checklistProgress(state.ck);

  const kpiCounts = KPIS.reduce(
    (acc, k, idx) => {
      const actual = state.kp[idx] ?? k.defaultActual;
      const status = ragOf(actual, k.target, k.higherIsBetter, k.tolerance);
      acc[status] += 1;
      return acc;
    },
    { G: 0, A: 0, R: 0 }
  );

  return (
    <>
      <div className="grid-kpi">
        <KpiCard
          label="Migration Phases"
          value={PHASES.length}
          sub="34–54 weeks typical + BAU"
        />
        <KpiCard
          label="Checklist Readiness"
          value={`${progress}%`}
          sub="Pre-move governance gates"
          accent={progress >= 80 ? 'green' : progress >= 40 ? 'amber' : 'default'}
        />
        <KpiCard
          label="Annual Saving Potential"
          value={formatMoney(bc.annualSaving)}
          sub={`${bc.c.buffered} target FTE (buffered)`}
          accent="green"
        />
        <KpiCard
          label="Payback Period"
          value={bc.breakeven ? `${bc.breakeven} mo` : 'Beyond horizon'}
          sub={`Horizon: ${state.bc.horizonMonths} months`}
          accent={bc.breakeven ? 'green' : 'red'}
        />
      </div>

      <h3 className="section-heading">KPI Health &amp; Readiness</h3>
      <div className="grid-2">
        <div
          className="card card-interactive"
          onClick={() => onNavigate(2)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate(2)}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            <h4 className="card-title" style={{ margin: 0 }}>
              Pre-Move Checklist Progress
            </h4>
            <span className="mono-num" style={{ fontWeight: 700 }}>
              {progress}%
            </span>
          </div>
          <ProgressBar percent={progress} />
          <p className="muted" style={{ margin: '10px 0 0' }}>
            Click to review 7 readiness areas and sign off pre-move gates.
          </p>
        </div>

        <div
          className="card card-interactive"
          onClick={() => onNavigate(4)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onNavigate(4)}
        >
          <h4 className="card-title" style={{ marginBottom: 10 }}>
            KPI Governance Snapshot ({KPIS.length} metrics)
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <RagPill status="G" label={`${kpiCounts.G} Green`} />
            <RagPill status="A" label={`${kpiCounts.A} Amber`} />
            <RagPill status="R" label={`${kpiCounts.R} Red`} />
          </div>
          <p className="muted" style={{ margin: '10px 0 0' }}>
            Click to update weekly actuals and inspect tolerance thresholds.
          </p>
        </div>
      </div>

      <h3 className="section-heading">8-Phase Migration Lifecycle</h3>
      <div className="card">
        <div className="grid-kpi" style={{ gap: 10 }}>
          {PHASES.map((p, idx) => (
            <div
              key={p.title}
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-subtle)',
                borderLeft: '3px solid var(--accent)',
                cursor: 'pointer',
              }}
              onClick={() => onNavigate(1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavigate(1)}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--tx)',
                }}
              >
                {p.title}
              </div>
              <div className="muted" style={{ fontSize: 11.5, marginTop: 2 }}>
                Phase {idx + 1} · {p.duration}
              </div>
            </div>
          ))}
        </div>
      </div>

      <h3 className="section-heading">Migration Models</h3>
      <div className="grid-3">
        <div className="card">
          <h4 className="card-title">Offshoring</h4>
          <p className="muted" style={{ margin: 0 }}>
            Moving work to a lower-cost location with structured KT, controls,
            and time-zone coverage.
          </p>
        </div>
        <div className="card">
          <h4 className="card-title">Onshoring</h4>
          <p className="muted" style={{ margin: 0 }}>
            Moving work to the home country or a higher-cost region for
            proximity, regulation, or speed.
          </p>
        </div>
        <div className="card">
          <h4 className="card-title">Reshoring</h4>
          <p className="muted" style={{ margin: 0 }}>
            Returning previously relocated work back to the home operating
            entity with controlled transition.
          </p>
        </div>
      </div>
    </>
  );
}
