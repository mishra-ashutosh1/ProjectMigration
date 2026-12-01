export type Theme = 'light' | 'dark';

export type RagStatus = 'G' | 'A' | 'R' | 'N';
export type TrendDirection = '↑' | '→' | '↓';
export type RaciValue = 'R' | 'A' | 'C' | 'I' | 'A/R' | '-';

export interface PhaseItem {
  title: string;
  duration: string;
  activities: string[];
  exitGate: string;
}

export interface KpiDefinition {
  category: string;
  name: string;
  target: number;
  higherIsBetter: boolean;
  tolerance: number;
  defaultActual: number;
}

export type RagRow = [
  string, // Workstream
  string, // Milestone
  string, // Owner
  string, // Due date
  string, // % complete
  RagStatus, // RAG
  TrendDirection, // Trend
  string, // Issue / risk
  string, // Mitigation
  string, // Next action
  string // Last updated
];

export interface RaciActivity {
  activity: string;
  assignments: RaciValue[];
}

export interface BusinessCaseInputs {
  volume: number;
  aht: number;
  workingDays: number;
  leave: number;
  holidays: number;
  training: number;
  hoursPerDay: number;
  utilization: number;
  buffer: number;
  currentFteCost: number;
  targetFteCost: number;
  transitionCost: number;
  dualRunMonths: number;
  rampup: number;
  attritionUplift: number;
  horizonMonths: number;
}

export interface AppState {
  ck: Record<string, boolean>;
  kp: number[];
  rag: RagRow[];
  raci: RaciValue[][];
  bc: BusinessCaseInputs;
  tab: number;
}

export interface FteResult {
  productive: number;
  base: number;
  planned: number;
  buffered: number;
}

export interface BusinessCaseResult {
  c: FteResult;
  currentAnnual: number;
  targetAnnual: number;
  annualSaving: number;
  monthlySaving: number;
  transitionMonthly: number;
  netDuringTransition: number;
  cumulative: number;
  breakeven: number | null;
  rows: [number, number, number][];
}

export interface FormulaDef {
  id: string;
  title: string;
  formula: string;
  fields: { label: string; defaultValue: number }[];
  compute: (values: number[]) => string;
}
