import { useState } from 'react';
import { cx } from '../types';

export interface WorkloadDriver {
  label: string;
  hours: number;
}

export interface WorkloadGaugeProps {
  /** Load percentage (0–150). */
  percent: number;
  label?: string;
  capacityHours?: number;
  drivers?: WorkloadDriver[];
}

/**
 * Semi-circular workload gauge with honest threshold badges
 * (healthy <80%, warning 80-100%, overloaded >100%) and hover driver breakdown.
 */
export function WorkloadGauge({
  percent,
  label = 'Weekly Load',
  capacityHours = 40,
  drivers = [],
}: WorkloadGaugeProps) {
  const [hovered, setHovered] = useState(false);
  const clamped = Math.max(0, Math.min(100, percent));
  const tone = percent > 100 ? 'danger' : percent >= 80 ? 'warning' : 'success';
  const verdict = percent > 100 ? 'Overloaded' : percent >= 80 ? 'Near peak' : 'Balanced';
  const r = 58;
  const halfCirc = Math.PI * r;
  const dashOffset = halfCirc * (1 - clamped / 100);
  const strokeVar =
    tone === 'danger'
      ? 'var(--lg-status-danger)'
      : tone === 'warning'
        ? 'var(--lg-accent)'
        : 'var(--lg-accent-strong)';

  return (
    <div
      className="lg-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="lg-card-head">
        <span className="lg-mc-label">{label}</span>
        <span className="lg-status-pill" data-tone={tone}>
          <span className="lg-status-dot" aria-hidden="true" />
          {verdict}
        </span>
      </div>

      <div style={{ position: 'relative', display: 'grid', placeItems: 'center', paddingTop: 4 }}>
        <svg viewBox="0 0 156 88" width="156" height="88" role="img" aria-label={`${label}: ${percent}% (${verdict})`}>
          <path
            d="M 20 78 A 58 58 0 0 1 136 78"
            fill="none"
            stroke="var(--lg-surface-subtle)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 20 78 A 58 58 0 0 1 136 78"
            fill="none"
            stroke={strokeVar}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={halfCirc}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div style={{ position: 'absolute', bottom: 4, textAlign: 'center' }}>
          <strong className={cx('lg-mc-val lg-tabular')}>{Math.round(percent)}%</strong>
          <div className="lg-mc-sub lg-tabular">
            {((percent / 100) * capacityHours).toFixed(1)}h / {capacityHours}h
          </div>
        </div>
      </div>

      {hovered && drivers.length > 0 && (
        <div className="lg-clist" aria-label="Load breakdown">
          {drivers.slice(0, 3).map((d) => (
            <div key={d.label} className="lg-clist-row">
              <span className="lg-clist-main">
                <span className="lg-clist-title">{d.label}</span>
              </span>
              <span className="lg-clist-trail lg-tabular">{d.hours}h</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
