import type {
  AppState,
  BusinessCaseInputs,
  KpiDefinition,
  PhaseItem,
  RaciActivity,
  RaciValue,
  RagRow,
} from './types';

export const STORAGE_KEY = 'project_migration_cc_v2';
export const THEME_KEY = 'project_migration_cc_theme';

export const TABS = [
  'Overview',
  'Phase Roadmap',
  'Pre-Move Checklist',
  'Formula Lab',
  'KPI Dashboard',
  'RAG Tracker',
  'RACI',
  'Business Case',
  'Data & Export',
] as const;

export const PHASES: PhaseItem[] = [
  {
    title: '1. Assess & business case',
    duration: '4–6 weeks',
    activities: [
      'Define scope, volume, peaks, AHT and dependencies',
      'Build fully loaded current vs target cost model',
      'Complete regulatory and data-privacy screening',
      'Approve scope and business case',
    ],
    exitGate: 'Approved scope and business case',
  },
  {
    title: '2. Design & blueprint',
    duration: '4–6 weeks',
    activities: [
      'Document SOPs, decision trees and exceptions',
      'Define controls, escalation matrix and governance',
      'Capture baseline SLA, quality and productivity KPIs',
      'Approve target operating model',
    ],
    exitGate: 'Blueprint, controls and baseline signed off',
  },
  {
    title: '3. Build & hire',
    duration: '6–10 weeks',
    activities: [
      'Hire and onboard delivery team',
      'Provision systems, access and licences',
      'Prepare Power BI, RPA and workflow tooling',
      'Plan retention and time-zone coverage',
    ],
    exitGate: 'Team, access and tools ready',
  },
  {
    title: '4. Knowledge transfer & shadowing',
    duration: '8–12 weeks',
    activities: [
      'Run module-wise knowledge-transfer sessions',
      'Shadow live work and document gaps',
      'Track KT completion by module',
      'Update SOPs with operational learnings',
    ],
    exitGate: 'Critical KT signed off',
  },
  {
    title: '5. Reverse KT & assisted run',
    duration: '4–6 weeks',
    activities: [
      'Conduct reverse KT and competency checks',
      'Process work with onshore review',
      'Log errors, rework and process gaps',
      'Close training and SOP gaps',
    ],
    exitGate: 'Quality meets target in assisted run',
  },
  {
    title: '6. Parallel run',
    duration: '4–8 weeks',
    activities: [
      'Process matching work in parallel',
      'Compare output, accuracy, TAT and SLA',
      'Test controls and retain audit evidence',
      'Agree go-live criteria',
    ],
    exitGate: 'Variance below tolerance; SLA stable',
  },
  {
    title: '7. Go-live & hypercare',
    duration: '4–6 weeks',
    activities: [
      'Complete formal go/no-go review',
      'Monitor SLA, backlog and defect leakage daily',
      'Operate escalation matrix and steering cadence',
      'Stabilise service and quality',
    ],
    exitGate: 'Stable SLAs and controlled hypercare exit',
  },
  {
    title: '8. Steady state & decommission',
    duration: 'Ongoing',
    activities: [
      'Hand over to BAU governance',
      'Decommission legacy capacity responsibly',
      'Track realised savings and attrition',
      'Run continuous-improvement reviews',
    ],
    exitGate: 'BAU stable and savings realised',
  },
];

export const CHECKLIST: Record<string, string[]> = {
  'Project selection': [
    'Volume, peaks and AHT documented',
    'Rule-based versus judgement-heavy work assessed',
    'Automation opportunities identified',
    'Onshore dependencies mapped',
  ],
  'Business case': [
    'Fully loaded current-state cost captured',
    'Target-state cost and transition cost estimated',
    'Net savings, one-time cost and payback calculated',
    'Ramp-up and attrition risks included',
  ],
  'Regulatory & compliance': [
    'Data privacy and cross-border requirements reviewed',
    'Data residency, access and PII masking defined',
    'Audit trail and control requirements documented',
    'Licensing and regulatory obligations confirmed',
  ],
  People: [
    'Attrition and retention risks assessed',
    'KT plan and owners assigned',
    'Labour-law and exit obligations reviewed',
    'Shift and time-zone coverage designed',
  ],
  'Technology & access': [
    'Systems and licence inventory completed',
    'Access provisioning lead times confirmed',
    'Data flows and dependent reports mapped',
    'Reporting and automation tools ready',
  ],
  'Project readiness': [
    'SOPs documented and version-controlled',
    'Exceptions and decision rules defined',
    'Escalation matrix established',
    'Baseline KPIs captured',
  ],
  Governance: [
    'Steering committee established',
    'RAID log initiated',
    'Change-control process defined',
    'Go/no-go gates agreed',
  ],
};

export const KPIS: KpiDefinition[] = [
  { category: 'Service', name: 'SLA compliance %', target: 95, higherIsBetter: true, tolerance: 2, defaultActual: 96.2 },
  { category: 'Service', name: 'Average TAT (hrs)', target: 1, higherIsBetter: false, tolerance: 0.2, defaultActual: 0.9 },
  { category: 'Service', name: 'Backlog (items)', target: 150, higherIsBetter: false, tolerance: 30, defaultActual: 200 },
  { category: 'Quality', name: 'Accuracy %', target: 98, higherIsBetter: true, tolerance: 1, defaultActual: 98.4 },
  { category: 'Quality', name: 'First Pass Yield %', target: 95, higherIsBetter: true, tolerance: 2, defaultActual: 94 },
  { category: 'Quality', name: 'Audit findings', target: 0, higherIsBetter: false, tolerance: 1, defaultActual: 0 },
  { category: 'Productivity', name: 'Items per FTE index', target: 100, higherIsBetter: true, tolerance: 5, defaultActual: 97 },
  { category: 'Productivity', name: 'Utilization %', target: 80, higherIsBetter: true, tolerance: 5, defaultActual: 82 },
  { category: 'People', name: 'Attrition % (annual)', target: 15, higherIsBetter: false, tolerance: 3, defaultActual: 12 },
  { category: 'People', name: 'Training completion %', target: 100, higherIsBetter: true, tolerance: 5, defaultActual: 92 },
  { category: 'Financial', name: 'Cost per transaction index', target: 100, higherIsBetter: false, tolerance: 5, defaultActual: 104 },
  { category: 'Financial', name: 'Savings realised % of plan', target: 100, higherIsBetter: true, tolerance: 5, defaultActual: 88 },
  { category: 'Transition', name: 'KT completion %', target: 100, higherIsBetter: true, tolerance: 5, defaultActual: 100 },
  { category: 'Transition', name: 'Milestones on time %', target: 100, higherIsBetter: true, tolerance: 10, defaultActual: 85 },
];

const INITIAL_OWNERS = [
  'Programme manager',
  'Onshore SME',
  'Offshore lead',
  'Offshore lead',
  'Offshore lead',
  'Programme manager',
  'Programme manager',
  'Sponsor',
];

export const INITIAL_RAG_ROWS: RagRow[] = PHASES.map((p, i) => [
  p.title,
  'Milestone',
  INITIAL_OWNERS[i],
  '',
  '0',
  'N',
  '→',
  '',
  '',
  '',
  '',
]);

export const RACI_ROLES = [
  'Sponsor',
  'Programme manager',
  'Onshore SME',
  'Offshore lead',
  'HR',
  'Legal/Compliance',
  'IT',
  'Quality/Risk',
];

export const RACI_ACTIVITIES: RaciActivity[] = [
  { activity: 'Business case approval', assignments: ['A', 'R', 'C', 'I', 'C', 'C', 'C', 'C'] },
  { activity: 'KT sessions', assignments: ['I', 'A', 'R', 'C', 'I', '-', '-', '-'] },
  { activity: 'SOP sign-off', assignments: ['I', 'C', 'A', 'R', '-', 'C', '-', 'C'] },
  { activity: 'Data privacy sign-off', assignments: ['I', 'C', 'C', 'C', '-', 'A/R', 'C', 'C'] },
  { activity: 'Access provisioning', assignments: ['I', 'A', '-', 'C', '-', 'C', 'R', '-'] },
  { activity: 'Parallel run', assignments: ['I', 'A', 'R', 'R', '-', '-', 'C', 'C'] },
  { activity: 'Go/no-go decision', assignments: ['A', 'R', 'C', 'C', 'C', 'C', 'C', 'C'] },
  { activity: 'Attrition and retention', assignments: ['I', 'C', 'I', 'C', 'A/R', '-', '-', '-'] },
  { activity: 'Hypercare', assignments: ['I', 'A', 'C', 'R', '-', '-', 'C', 'C'] },
];

export const RACI_CYCLE_ORDER: RaciValue[] = ['R', 'A', 'C', 'I', 'A/R', '-'];

export const DEFAULT_BUSINESS_CASE: BusinessCaseInputs = {
  volume: 120000,
  aht: 0.25,
  workingDays: 260,
  leave: 26,
  holidays: 10,
  training: 5,
  hoursPerDay: 8,
  utilization: 80,
  buffer: 12,
  currentFteCost: 450000,
  targetFteCost: 270000,
  transitionCost: 900000,
  dualRunMonths: 4,
  rampup: 70,
  attritionUplift: 8,
  horizonMonths: 24,
};

export function createInitialState(): AppState {
  return {
    ck: {},
    kp: KPIS.map((k) => k.defaultActual),
    rag: INITIAL_RAG_ROWS.map((r) => [...r] as RagRow),
    raci: RACI_ACTIVITIES.map((r) => [...r.assignments]),
    bc: { ...DEFAULT_BUSINESS_CASE },
    tab: 0,
  };
}
