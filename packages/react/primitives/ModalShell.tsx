import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../types';

export interface ModalShellProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Unified viewport-centered Liquid Glass modal (22px radius, frosted backdrop, circular close button,
 * Escape close + focus return, and Portal-safe host attribute for nested popovers).
 */
export function ModalShell({
  open,
  onOpenChange,
  title,
  description,
  badge,
  size = 'md',
  footer,
  children,
}: ModalShellProps) {
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      prevFocusRef.current?.focus?.();
    };
  }, [open, onOpenChange]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="lg-modal-backdrop"
      data-modal-portal-host="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cx(
          'lg-modal-shell',
          size === 'sm' && 'is-sm',
          size === 'lg' && 'is-lg',
          size === 'xl' && 'is-xl',
        )}
      >
        <header className="lg-modal-head">
          <div>
            <div className="lg-modal-title-row">
              <h2 className="lg-modal-title">{title}</h2>
              {badge}
            </div>
            {description && <p className="lg-modal-desc">{description}</p>}
          </div>
          <button
            type="button"
            className="lg-circle-btn is-sm"
            aria-label="Close dialog"
            onClick={() => onOpenChange(false)}
          >
            ✕
          </button>
        </header>
        <div className="lg-modal-body">{children}</div>
        {footer && <footer className="lg-modal-foot">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}

export function ModalGrid({ children }: { children: ReactNode }) {
  return <div className="lg-modal-grid-2">{children}</div>;
}
