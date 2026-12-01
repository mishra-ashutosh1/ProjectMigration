import { useEffect, useState } from 'react';
import { BusinessCaseTab } from './components/BusinessCaseTab';
import { ChecklistTab } from './components/ChecklistTab';
import { DataExportTab } from './components/DataExportTab';
import { FormulaLabTab } from './components/FormulaLabTab';
import { KpiDashboardTab } from './components/KpiDashboardTab';
import { OverviewTab } from './components/OverviewTab';
import { PhaseRoadmapTab } from './components/PhaseRoadmapTab';
import { RaciTab } from './components/RaciTab';
import { RagTrackerTab } from './components/RagTrackerTab';
import {
  RACI_CYCLE_ORDER,
  STORAGE_KEY,
  TABS,
  THEME_KEY,
  createInitialState,
} from './data';
import type {
  AppState,
  BusinessCaseInputs,
  RagRow,
  RagStatus,
  Theme,
  TrendDirection,
} from './types';
import { loadState, saveState } from './utils';

function getInitialTheme(): Theme {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return 'light';
}

export function App() {
  const [state, setState] = useState<AppState>(loadState);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleChecklist = (key: string, checked: boolean) => {
    setState((prev) => ({
      ...prev,
      ck: { ...prev.ck, [key]: checked },
    }));
  };

  const handleKpiChange = (index: number, value: number) => {
    setState((prev) => ({
      ...prev,
      kp: prev.kp.map((v, i) => (i === index ? value : v)),
    }));
  };

  const handleRagCellChange = (
    rowIndex: number,
    colIndex: number,
    value: string
  ) => {
    setState((prev) => ({
      ...prev,
      rag: prev.rag.map((row, i) => {
        if (i !== rowIndex) return row;
        const next = [...row] as RagRow;
        if (colIndex === 5) {
          next[5] = value as RagStatus;
        } else if (colIndex === 6) {
          next[6] = value as TrendDirection;
        } else {
          next[colIndex] = value;
        }
        return next;
      }),
    }));
  };

  const handleAddRagRow = () => {
    setState((prev) => ({
      ...prev,
      rag: [
        ...prev.rag,
        ['', '', '', '', '0', 'N', '→', '', '', '', ''],
      ],
    }));
  };

  const handleCycleRaci = (rowIndex: number, colIndex: number) => {
    setState((prev) => ({
      ...prev,
      raci: prev.raci.map((row, i) => {
        if (i !== rowIndex) return row;
        return row.map((val, j) => {
          if (j !== colIndex) return val;
          const nextIdx =
            (RACI_CYCLE_ORDER.indexOf(val) + 1) % RACI_CYCLE_ORDER.length;
          return RACI_CYCLE_ORDER[nextIdx];
        });
      }),
    }));
  };

  const handleBusinessCaseChange = (
    key: keyof BusinessCaseInputs,
    value: number
  ) => {
    setState((prev) => ({
      ...prev,
      bc: { ...prev.bc, [key]: value },
    }));
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<AppState>;
        if (!parsed || !parsed.bc) {
          throw new Error('Invalid format');
        }
        const defaults = createInitialState();
        setState({
          ...defaults,
          ...parsed,
          bc: { ...defaults.bc, ...parsed.bc },
        });
      } catch {
        alert('Invalid Project Migration state file.');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
  };

  return (
    <>
      <header>
        <button
          className="theme-btn"
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle light or dark theme"
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
        <h1>Project Migration Command Center v2</h1>
        <p className="sub">
          Offshoring · Onshoring · Reshoring — persistence, export/import, KPI
          governance and business-case modelling
        </p>
      </header>

      <nav aria-label="Sections">
        <div>
          {TABS.map((label, idx) => (
            <button
              key={label}
              type="button"
              className={idx === state.tab ? 'on' : ''}
              onClick={() => setState((prev) => ({ ...prev, tab: idx }))}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <main>
        {state.tab === 0 && <OverviewTab state={state} />}
        {state.tab === 1 && <PhaseRoadmapTab />}
        {state.tab === 2 && (
          <ChecklistTab ck={state.ck} onToggle={handleToggleChecklist} />
        )}
        {state.tab === 3 && <FormulaLabTab />}
        {state.tab === 4 && (
          <KpiDashboardTab kp={state.kp} onChange={handleKpiChange} />
        )}
        {state.tab === 5 && (
          <RagTrackerTab
            rag={state.rag}
            onCellChange={handleRagCellChange}
            onAddRow={handleAddRagRow}
          />
        )}
        {state.tab === 6 && (
          <RaciTab raci={state.raci} onCycle={handleCycleRaci} />
        )}
        {state.tab === 7 && (
          <BusinessCaseTab
            bc={state.bc}
            onChange={handleBusinessCaseChange}
          />
        )}
        {state.tab === 8 && (
          <DataExportTab
            state={state}
            onImport={handleImport}
            onReset={handleReset}
          />
        )}
      </main>

      <footer>
        © 2026 Ashutosh Mishra. All rights reserved. ·{' '}
        <a
          href="https://ashutosh-m.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Portfolio
        </a>
      </footer>
    </>
  );
}

export default App;
