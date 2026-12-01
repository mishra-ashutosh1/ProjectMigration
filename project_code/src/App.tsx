import { BusinessCaseTab } from './components/BusinessCaseTab';
import { ChecklistTab } from './components/ChecklistTab';
import { DataExportTab } from './components/DataExportTab';
import { FormulaLabTab } from './components/FormulaLabTab';
import { KpiDashboardTab } from './components/KpiDashboardTab';
import { OverviewTab } from './components/OverviewTab';
import { PhaseRoadmapTab } from './components/PhaseRoadmapTab';
import { RaciTab } from './components/RaciTab';
import { RagTrackerTab } from './components/RagTrackerTab';
import { TabIcon } from './components/ui/Icons';
import { TABS } from './data';
import { useMigrationStore } from './hooks/useMigrationStore';
import { useTheme } from './hooks/useTheme';
import { checklistProgress } from './utils';

const TAB_SUBTITLES = [
  'Executive readiness, savings potential, and migration lifecycle snapshot',
  '8-phase delivery plan with activities, durations, and exit gates',
  '28 pre-move governance checks across 7 operational domains',
  'Standalone interactive calculators for SLA, TAT, FTE, quality, and payback',
  '14 operational KPIs with automatic tolerance-based RAG scoring',
  'Editable workstream milestone, risk, and mitigation register',
  'Interactive responsibility matrix with live A/R validation',
  'FTE sizing, transition ramp-up, and cumulative payback modelling',
  'Local persistence, CSV/JSON export, scenario restore, and reset',
];

export function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    state,
    setTab,
    toggleChecklist,
    setCategoryChecklist,
    updateKpi,
    updateRagCell,
    addRagRow,
    deleteRagRow,
    cycleRaci,
    updateBusinessCase,
    importState,
    resetState,
  } = useMigrationStore();

  const progress = checklistProgress(state.ck);

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="sidebar-brand">
          <div className="brand-eyebrow">
            <span className="brand-dot" />
            Command Center
          </div>
          <h1 className="brand-title">Project Migration</h1>
          <p className="brand-sub">Offshoring · Onshoring · Reshoring</p>
        </div>

        <nav className="sidebar-nav" aria-label="Sections">
          {TABS.map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`nav-item ${idx === state.tab ? 'active' : ''}`}
              onClick={() => setTab(idx)}
            >
              <TabIcon index={idx} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-health">
            <div className="sidebar-health-row">
              <span>Readiness</span>
              <strong>{progress}%</strong>
            </div>
            <div className="sidebar-health-row" style={{ marginTop: 4 }}>
              <span>Horizon</span>
              <strong>{state.bc.horizonMonths} mo</strong>
            </div>
          </div>

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
          >
            {theme === 'dark' ? '☀️ Switch to Light' : '🌙 Switch to Dark'}
          </button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-title-group">
            <h2>{TABS[state.tab]}</h2>
            <p className="topbar-subtitle">{TAB_SUBTITLES[state.tab]}</p>
          </div>
          <div className="topbar-actions">
            <button
              className="btn btn-sm mobile-theme-btn"
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
            >
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </header>

        <main className="content">
          {state.tab === 0 && (
            <OverviewTab state={state} onNavigate={setTab} />
          )}
          {state.tab === 1 && <PhaseRoadmapTab />}
          {state.tab === 2 && (
            <ChecklistTab
              ck={state.ck}
              onToggle={toggleChecklist}
              onSetCategory={setCategoryChecklist}
            />
          )}
          {state.tab === 3 && <FormulaLabTab />}
          {state.tab === 4 && (
            <KpiDashboardTab kp={state.kp} onChange={updateKpi} />
          )}
          {state.tab === 5 && (
            <RagTrackerTab
              rag={state.rag}
              onCellChange={updateRagCell}
              onAddRow={addRagRow}
              onDeleteRow={deleteRagRow}
            />
          )}
          {state.tab === 6 && (
            <RaciTab raci={state.raci} onCycle={cycleRaci} />
          )}
          {state.tab === 7 && (
            <BusinessCaseTab
              bc={state.bc}
              onChange={updateBusinessCase}
            />
          )}
          {state.tab === 8 && (
            <DataExportTab
              state={state}
              onImport={importState}
              onReset={resetState}
            />
          )}
        </main>

        <footer className="app-footer">
          © 2026 Ashutosh Mishra. All rights reserved. ·{' '}
          <a
            href="https://ashutosh-m.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Portfolio
          </a>
        </footer>
      </div>
    </div>
  );
}

export default App;
