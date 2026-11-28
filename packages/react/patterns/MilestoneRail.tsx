import { cx } from '../types';

export interface MilestoneStation {
  label: string;
  caption?: string;
}

export interface MilestoneRailProps {
  /** Exactly 3 ordered stations for the clean 3-station horizontal milestone rail. */
  stations: [MilestoneStation, MilestoneStation, MilestoneStation];
  /** 0 = first station active, 1 = middle station active, 2 = final station completed/active. */
  activeIndex: 0 | 1 | 2;
}

export function MilestoneRail({ stations, activeIndex }: MilestoneRailProps) {
  const fillWidth = activeIndex === 0 ? '0%' : activeIndex === 1 ? '50%' : '100%';
  const positions = ['is-first', 'is-mid', 'is-last'] as const;

  return (
    <div className="lg-rail-wrap" role="list" aria-label="Milestone progress">
      <div className="lg-rail-track" aria-hidden="true">
        <span className="lg-rail-fill" style={{ width: fillWidth }} />
      </div>
      <div className="lg-rail-stops">
        {stations.map((station, idx) => {
          const isDone = idx < activeIndex || (activeIndex === 2 && idx === 2);
          const isCurrent = idx === activeIndex && activeIndex < 2;
          return (
            <div
              key={station.label}
              role="listitem"
              aria-current={isCurrent ? 'step' : undefined}
              className={cx('lg-rail-stop', positions[idx], isDone && 'is-done', isCurrent && 'is-current')}
            >
              <span className="lg-rail-node" aria-hidden="true">
                {isDone ? '✓' : ''}
              </span>
              <span className="lg-rail-label">{station.label}</span>
              {station.caption && <span className="lg-mc-sub">{station.caption}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
