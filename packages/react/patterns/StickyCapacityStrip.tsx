import { cx } from '../types';

export interface CapacityBucket {
  label: string;
  utilizationPct: number;
  hoursLabel?: string;
}

export interface StickyCapacityStripProps {
  title?: string;
  subtitle?: string;
  buckets: CapacityBucket[];
  /** Threshold at which a bucket shifts from calm neutral slate to theme accent. Default: 80. */
  warnThreshold?: number;
}

/**
 * 58px real-time sticky capacity load strip for planning & Gantt views.
 * Quiet neutral bars below threshold; crisp accent highlight at >=80%; danger alert >100%.
 */
export function StickyCapacityStrip({
  title = 'Team Capacity',
  subtitle = 'Quiet <80% · Accent 80–100% · Alert >100%',
  buckets,
  warnThreshold = 80,
}: StickyCapacityStripProps) {
  return (
    <section className="lg-capacity-strip" aria-label={title}>
      <div>
        <div className="lg-card-title">{title}</div>
        <div className="lg-card-sub">{subtitle}</div>
      </div>

      <div className="lg-capacity-bars">
        {buckets.map((bucket) => {
          const isOver = bucket.utilizationPct > 100;
          const isHigh = !isOver && bucket.utilizationPct >= warnThreshold;
          const barHeight = `${Math.max(8, Math.min(100, bucket.utilizationPct))}%`;
          return (
            <div
              key={bucket.label}
              className={cx('lg-capacity-cell', isHigh && 'is-high', isOver && 'is-over')}
              title={`${bucket.label}: ${bucket.utilizationPct}%${bucket.hoursLabel ? ` (${bucket.hoursLabel})` : ''}`}
            >
              <div className="lg-capacity-track">
                <span className="lg-capacity-fill" style={{ height: barHeight }} />
              </div>
              <span className="lg-capacity-label">
                {bucket.label}
                {isHigh || isOver ? ` · ${bucket.utilizationPct}%` : ''}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
