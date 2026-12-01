import { CHECKLIST, KPIS, STORAGE_KEY, createInitialState } from './data';
import type {
  AppState,
  BusinessCaseInputs,
  BusinessCaseResult,
  FteResult,
  RaciValue,
  RagStatus,
} from './types';

export function formatNumber(x: number, decimals = 1): string {
  return Number.isFinite(x)
    ? x.toLocaleString(undefined, { maximumFractionDigits: decimals })
    : '-';
}

export function formatMoney(x: number): string {
  return Number.isFinite(x) ? '₹' + formatNumber(x, 0) : '-';
}

export function ragOf(
  actual: number,
  target: number,
  higherIsBetter: boolean,
  tolerance: number
): Exclude<RagStatus, 'N'> {
  const diff = higherIsBetter ? actual - target : target - actual;
  return diff >= 0 ? 'G' : diff >= -tolerance ? 'A' : 'R';
}

export function ragLabel(status: RagStatus): string {
  const labels: Record<RagStatus, string> = {
    G: 'Green',
    A: 'Amber',
    R: 'Red',
    N: 'Not started',
  };
  return labels[status];
}

export function checklistProgress(ck: Record<string, boolean>): number {
  const total = Object.values(CHECKLIST).flat().length;
  if (total === 0) return 0;
  const done = Object.values(ck).filter(Boolean).length;
  return Math.round((done / total) * 100);
}

export function calcFTE(v: BusinessCaseInputs): FteResult {
  const productive =
    ((v.workingDays - v.leave - v.holidays - v.training) *
      v.hoursPerDay *
      v.utilization) /
    100;
  const base = productive > 0 ? (v.volume * v.aht) / productive : 0;
  return {
    productive,
    base,
    planned: Math.ceil(base),
    buffered: Math.ceil(base * (1 + v.buffer / 100)),
  };
}

export function calculateBusinessCase(v: BusinessCaseInputs): BusinessCaseResult {
  const c = calcFTE(v);
  const currentAnnual = v.currentFteCost * c.planned;
  const targetAnnual =
    v.targetFteCost * c.buffered * (1 + v.attritionUplift / 100);
  const annualSaving = Math.max(0, currentAnnual - targetAnnual);
  const monthlySaving = annualSaving / 12;
  const transitionMonthly = v.transitionCost / Math.max(1, v.dualRunMonths);
  const netDuringTransition = monthlySaving - transitionMonthly;

  let cumulative = 0;
  let breakeven: number | null = null;
  const rows: [number, number, number][] = [];

  for (let m = 1; m <= v.horizonMonths; m++) {
    const productivity = m <= v.dualRunMonths ? v.rampup / 100 : 1;
    const saving =
      monthlySaving * productivity -
      (m <= v.dualRunMonths ? transitionMonthly : 0);
    cumulative += saving;
    rows.push([m, saving, cumulative]);
    if (breakeven === null && cumulative >= v.transitionCost) {
      breakeven = m;
    }
  }

  return {
    c,
    currentAnnual,
    targetAnnual,
    annualSaving,
    monthlySaving,
    transitionMonthly,
    netDuringTransition,
    cumulative,
    breakeven,
    rows,
  };
}

export function raciCheck(row: RaciValue[]): 'OK' | 'Fix' {
  const accountable = row.filter((x) => x === 'A' || x === 'A/R').length;
  const responsible = row.filter((x) => x === 'R' || x === 'A/R').length;
  return accountable === 1 && responsible >= 1 ? 'OK' : 'Fix';
}

export function loadState(): AppState {
  const fallback = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (parsed && parsed.bc) {
      return {
        ...fallback,
        ...parsed,
        bc: { ...fallback.bc, ...parsed.bc },
      };
    }
  } catch {
    // Ignore malformed storage and use defaults
  }
  return fallback;
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function toCsv(rows: (string | number)[][]): string {
  return rows
    .map((r) =>
      r.map((x) => `"${String(x ?? '').replace(/"/g, '""')}"`).join(',')
    )
    .join('\n');
}

function downloadFile(name: string, content: string, type: string): void {
  const a = document.createElement('a');
  const url = URL.createObjectURL(new Blob([content], { type }));
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportCSV(state: AppState): void {
  const rows: (string | number)[][] = [
    ['Type', 'Category', 'Name', 'Target', 'Tolerance', 'Actual', 'RAG'],
  ];
  KPIS.forEach((k, i) => {
    const actual = state.kp[i] ?? k.defaultActual;
    rows.push([
      'KPI',
      k.category,
      k.name,
      k.target,
      k.tolerance,
      actual,
      ragOf(actual, k.target, k.higherIsBetter, k.tolerance),
    ]);
  });
  rows.push([]);
  rows.push([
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
  ]);
  state.rag.forEach((r) => rows.push(r));
  downloadFile('project-migration-dashboard.csv', toCsv(rows), 'text/csv');
}

export function exportJSON(state: AppState): void {
  downloadFile(
    'project-migration-state.json',
    JSON.stringify(state, null, 2),
    'application/json'
  );
}
