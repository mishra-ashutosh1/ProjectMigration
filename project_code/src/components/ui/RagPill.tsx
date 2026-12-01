import type { RagStatus } from '../../types';
import { ragLabel } from '../../utils';

interface RagPillProps {
  status: RagStatus;
  label?: string;
}

export function RagPill({ status, label }: RagPillProps) {
  return (
    <span className={`pill pill-${status}`}>
      <span className="pill-dot" />
      {label ?? ragLabel(status)}
    </span>
  );
}
