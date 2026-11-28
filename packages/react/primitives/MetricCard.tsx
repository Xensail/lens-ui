import type { ReactNode } from 'react';
import { cx, type MetricDataState, type SemanticTone } from '../types';

export interface MetricCardProps {
  label: string;
  value?: ReactNode;
  unit?: string;
  sub?: ReactNode;
  state?: MetricDataState;
  trend?: string;
  trendTone?: SemanticTone;
  updatedAt?: string;
  sourceNote?: string;
  active?: boolean;
  onRetry?: () => void;
  onClick?: () => void;
}

const STATE_COPY: Record<Exclude<MetricDataState, 'ready' | 'loading' | 'stale'>, { title: string; tone: SemanticTone; hint: string }> = {
  empty: { title: 'No records', tone: 'default', hint: 'No observations match the active filter.' },
  not_connected: { title: 'Not connected', tone: 'info', hint: 'Connect data source to begin tracking.' },
  insufficient: { title: 'Insufficient sample', tone: 'warning', hint: 'Sample below reporting threshold; chart omitted.' },
  error: { title: 'Load failed', tone: 'danger', hint: 'Unable to fetch this metric right now.' },
  forbidden: { title: 'Restricted', tone: 'default', hint: 'Your role does not have access to this metric.' },
};

/**
 * 8-State Honest Executive MetricCard:
 * Explicitly differentiates loading, ready(0), empty, not_connected, insufficient,
 * error, stale, and forbidden — zero fake zeros or synthetic sparklines.
 */
export function MetricCard({
  label,
  value,
  unit,
  sub,
  state = 'ready',
  trend,
  trendTone = 'default',
  updatedAt,
  sourceNote,
  active = false,
  onRetry,
  onClick,
}: MetricCardProps) {
  const isInteractive = Boolean(onClick) && state !== 'forbidden';

  const body = (
    <>
      <div className="lg-mc-head">
        <span className="lg-mc-label">{label}</span>
        {state === 'stale' && (
          <span className="lg-status-pill" data-tone="warning">
            <span className="lg-status-dot" aria-hidden="true" />
            Stale{updatedAt ? ` · ${updatedAt}` : ''}
          </span>
        )}
        {state !== 'ready' && state !== 'loading' && state !== 'stale' && (
          <span className="lg-status-pill" data-tone={STATE_COPY[state].tone}>
            <span className="lg-status-dot" aria-hidden="true" />
            {STATE_COPY[state].title}
          </span>
        )}
        {state === 'ready' && sourceNote && (
          <span className="lg-status-pill" title={sourceNote} aria-label={sourceNote}>
            ⓘ
          </span>
        )}
      </div>

      <div className="lg-mc-val-row">
        {state === 'loading' ? (
          <div className="lg-mc-skeleton" aria-busy="true" aria-label="Loading metric" />
        ) : state === 'ready' || state === 'stale' ? (
          <>
            <strong className="lg-mc-val">{value}</strong>
            {unit && <span className="lg-mc-unit">{unit}</span>}
            {trend && (
              <span className="lg-status-pill" data-tone={trendTone}>
                {trend}
              </span>
            )}
          </>
        ) : (
          <strong className="lg-mc-val is-muted">{STATE_COPY[state].title}</strong>
        )}
      </div>

      <div className="lg-mc-sub">
        {state === 'loading'
          ? 'Fetching verified observation…'
          : state === 'ready' || state === 'stale'
            ? sub
            : (sub ?? STATE_COPY[state].hint)}
        {state === 'error' && onRetry && (
          <>
            {' '}
            <button type="button" className="lg-btn lg-btn-ghost lg-btn-sm" onClick={(e) => { e.stopPropagation(); onRetry(); }}>
              Retry
            </button>
          </>
        )}
      </div>
    </>
  );

  if (isInteractive) {
    return (
      <button
        type="button"
        className={cx('lg-mc-card is-clickable', active && 'is-active')}
        onClick={onClick}
      >
        {body}
      </button>
    );
  }

  return <article className={cx('lg-mc-card', active && 'is-active')}>{body}</article>;
}
