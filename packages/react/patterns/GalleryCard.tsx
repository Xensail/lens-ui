import type { ReactNode } from 'react';
import type { SemanticTone } from '../types';

export interface GalleryMetric {
  label: string;
  value: string | number;
}

export interface GalleryCardProps {
  title: string;
  statusLabel: string;
  statusTone?: SemanticTone;
  cover?: ReactNode;
  metrics: [GalleryMetric, GalleryMetric, GalleryMetric];
  chips?: string[];
  members?: string[];
  actionLabel?: string;
  onOpen?: () => void;
}

/**
 * Equal-height bento gallery card:
 * 16:10 cover slot, 3-up tabular metrics, single-row clipped chip strip,
 * avatar initials stack, and deep-charcoal enter capsule.
 */
export function GalleryCard({
  title,
  statusLabel,
  statusTone = 'accent',
  cover,
  metrics,
  chips = [],
  members = [],
  actionLabel = 'Open →',
  onOpen,
}: GalleryCardProps) {
  return (
    <article className="lg-gallery-card">
      <div className="lg-gallery-cover">
        {cover}
        <span
          className="lg-status-pill"
          data-tone={statusTone}
          style={{ position: 'absolute', top: 10, right: 10 }}
        >
          <span className="lg-status-dot" aria-hidden="true" />
          {statusLabel}
        </span>
      </div>

      <div className="lg-gallery-body">
        <h3 className="lg-card-title">{title}</h3>

        <div className="lg-gallery-metrics">
          {metrics.map((m) => (
            <div key={m.label} className="lg-gallery-metric-cell">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>

        <div className="lg-gallery-chips">
          {chips.slice(0, 3).map((chip) => (
            <span key={chip} className="lg-status-pill">
              {chip}
            </span>
          ))}
        </div>

        <div className="lg-gallery-footer">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            {members.slice(0, 3).map((m) => (
              <span key={m} className="lg-status-pill">
                {m}
              </span>
            ))}
          </div>
          {onOpen && (
            <button type="button" className="lg-btn lg-btn-primary lg-btn-sm" onClick={onOpen}>
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
