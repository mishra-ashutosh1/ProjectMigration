import { useCallback, useEffect, useState } from 'react';
import { RACI_CYCLE_ORDER, STORAGE_KEY, createInitialState } from '../data';
import type {
  AppState,
  BusinessCaseInputs,
  RagRow,
  RagStatus,
  TrendDirection,
} from '../types';
import { loadState, saveState } from '../utils';

export function useMigrationStore() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const setTab = useCallback((tab: number) => {
    setState((prev) => ({ ...prev, tab }));
  }, []);

  const toggleChecklist = useCallback((key: string, checked: boolean) => {
    setState((prev) => ({
      ...prev,
      ck: { ...prev.ck, [key]: checked },
    }));
  }, []);

  const setCategoryChecklist = useCallback(
    (category: string, count: number, checked: boolean) => {
      setState((prev) => {
        const nextCk = { ...prev.ck };
        for (let i = 0; i < count; i++) {
          nextCk[`${category}${i}`] = checked;
        }
        return { ...prev, ck: nextCk };
      });
    },
    []
  );

  const updateKpi = useCallback((index: number, value: number) => {
    setState((prev) => ({
      ...prev,
      kp: prev.kp.map((v, i) => (i === index ? value : v)),
    }));
  }, []);

  const updateRagCell = useCallback(
    (rowIndex: number, colIndex: number, value: string) => {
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
    },
    []
  );

  const addRagRow = useCallback(() => {
    setState((prev) => ({
      ...prev,
      rag: [...prev.rag, ['', '', '', '', '0', 'N', '→', '', '', '', '']],
    }));
  }, []);

  const deleteRagRow = useCallback((rowIndex: number) => {
    setState((prev) => ({
      ...prev,
      rag: prev.rag.filter((_, i) => i !== rowIndex),
    }));
  }, []);

  const cycleRaci = useCallback((rowIndex: number, colIndex: number) => {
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
  }, []);

  const updateBusinessCase = useCallback(
    (key: keyof BusinessCaseInputs, value: number) => {
      setState((prev) => ({
        ...prev,
        bc: { ...prev.bc, [key]: value },
      }));
    },
    []
  );

  const importState = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<AppState>;
        if (!parsed || typeof parsed !== 'object' || !parsed.bc) {
          return {
            ok: false,
            error: 'Invalid Project Migration state file (missing business case data).',
          };
        }
        const defaults = createInitialState();
        setState({
          ...defaults,
          ...parsed,
          bc: { ...defaults.bc, ...parsed.bc },
        });
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: 'Could not parse JSON file. Please check the file format.',
        };
      }
    },
    []
  );

  const resetState = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(createInitialState());
  }, []);

  return {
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
  };
}
