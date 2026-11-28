import type { ReactNode } from 'react';
import { cx } from '../types';

export interface CleanListProps {
  ariaLabel?: string;
  emptyText?: string;
  isEmpty?: boolean;
  children: ReactNode;
}

export function CleanList({
  ariaLabel,
  emptyText = 'No items yet',
  isEmpty = false,
  children,
}: CleanListProps) {
  if (isEmpty) {
    return <p className="lg-dt-empty">{emptyText}</p>;
  }
  return (
    <div className="lg-clist" role="list" aria-label={ariaLabel}>
      {children}
    </div>
  );
}

export interface CleanListItemProps {
  title: ReactNode;
  meta?: ReactNode;
  trailing?: ReactNode;
  tone?: 'default' | 'accent' | 'success' | 'warning' | 'danger';
  onClick?: () => void;
}

export function CleanListItem({
  title,
  meta,
  trailing,
  tone = 'default',
  onClick,
}: CleanListItemProps) {
  const dotClass = cx(
    'lg-clist-dot',
    tone === 'accent' && 'is-accent',
    tone === 'success' && 'is-success',
    tone === 'warning' && 'is-warning',
    tone === 'danger' && 'is-danger',
  );

  const inner = (
    <>
      <i className={dotClass} aria-hidden="true" />
      <span className="lg-clist-main">
        <span className="lg-clist-title">{title}</span>
        {meta && <span className="lg-clist-meta">{meta}</span>}
      </span>
      {trailing && <span className="lg-clist-trail">{trailing}</span>}
    </>
  );

  if (onClick) {
    return (
      <button type="button" role="listitem" className="lg-clist-row is-clickable" onClick={onClick}>
        {inner}
      </button>
    );
  }

  return (
    <div role="listitem" className="lg-clist-row">
      {inner}
    </div>
  );
}
