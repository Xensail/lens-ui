import type { PriorityLevel } from '../types';

const LABELS: Record<PriorityLevel, { label: string; bars: number }> = {
  p0: { label: 'Urgent', bars: 4 },
  p1: { label: 'High', bars: 3 },
  p2: { label: 'Medium', bars: 2 },
  p3: { label: 'Low', bars: 1 },
};

export interface PrioritySignalProps {
  level: PriorityLevel;
  showLabel?: boolean;
  customLabel?: string;
}

/**
 * Stepped signal-bar priority indicator (4-level ascending bars).
 */
export function PrioritySignal({ level, showLabel = true, customLabel }: PrioritySignalProps) {
  const meta = LABELS[level];
  return (
    <span className="lg-prio-badge" data-level={level}>
      <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">
        {[0, 1, 2, 3].map((idx) => {
          const active = idx < meta.bars;
          const h = 3 + idx * 2.5;
          return (
            <rect
              key={idx}
              x={idx * 3.5}
              y={12 - h}
              width="2.4"
              height={h}
              rx="1"
              fill="currentColor"
              opacity={active ? 1 : 0.22}
            />
          );
        })}
      </svg>
      {showLabel && <span>{customLabel ?? meta.label}</span>}
    </span>
  );
}
