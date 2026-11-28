import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../types';

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function formatIsoDay(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function normalizeIsoDate(raw?: string | null): string {
  if (!raw) return '';
  const match = String(raw).trim().match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : '';
}

function shiftMonth(ym: string, delta: number): string {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

function buildMonthCells(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;
  return Array.from({ length: totalCells }, (_, i) => {
    const cellDate = new Date(Date.UTC(y, m - 1, 1 - offset + i));
    const iso = `${cellDate.getUTCFullYear()}-${String(cellDate.getUTCMonth() + 1).padStart(2, '0')}-${String(cellDate.getUTCDate()).padStart(2, '0')}`;
    return { date: iso, dayNum: cellDate.getUTCDate(), inMonth: iso.startsWith(ym) };
  });
}

export interface DatePickerPopoverProps {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (nextDate: string) => void;
  disabled?: boolean;
  required?: boolean;
  variant?: 'box' | 'inline';
  compact?: boolean;
  placeholder?: string;
  ariaLabel?: string;
}

/**
 * Zero-native-<input type="date"> Liquid Glass circular calendar popover.
 */
export function DatePickerPopover({
  id,
  name,
  value,
  defaultValue = '',
  onChange,
  disabled = false,
  required = false,
  variant = 'box',
  compact = false,
  placeholder = 'Pick a date',
  ariaLabel = 'Choose date',
}: DatePickerPopoverProps) {
  const today = useMemo(() => formatIsoDay(new Date()), []);
  const isControlled = value !== undefined;
  const [internalVal, setInternalVal] = useState(() => normalizeIsoDate(defaultValue));
  const currentVal = isControlled ? normalizeIsoDate(value) : internalVal;

  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState(() => (currentVal || today).slice(0, 7));
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setViewMonth((currentVal || today).slice(0, 7));
  }, [open, currentVal, today]);

  const closePopover = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  const commitDate = (next: string) => {
    if (!isControlled) setInternalVal(next);
    onChange?.(next);
    closePopover(true);
  };

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !popRef.current) return;
    const sync = () => {
      if (!triggerRef.current || !popRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const popH = popRef.current.getBoundingClientRect().height || 310;
      const openAbove = vh - rect.bottom - 10 < popH && rect.top - 10 > vh - rect.bottom - 10;
      const top = openAbove ? Math.max(8, rect.top - popH - 6) : Math.min(vh - popH - 8, rect.bottom + 6);
      const left = Math.min(Math.max(8, rect.left), Math.max(8, vw - 284));
      popRef.current.style.setProperty('--lg-pop-x', `${Math.round(left)}px`);
      popRef.current.style.setProperty('--lg-pop-y', `${Math.round(top)}px`);
    };
    sync();
    const raf = requestAnimationFrame(sync);
    window.addEventListener('resize', sync);
    window.addEventListener('scroll', sync, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', sync);
      window.removeEventListener('scroll', sync, true);
    };
  }, [open, viewMonth]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || popRef.current?.contains(target)) return;
      closePopover(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closePopover(true);
      }
    };
    document.addEventListener('mousedown', onDown, true);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown, true);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open, closePopover]);

  const cells = useMemo(() => buildMonthCells(viewMonth), [viewMonth]);
  const [yr, mo] = viewMonth.split('-').map(Number);
  const heading = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(yr, mo - 1, 1)),
  );

  const portalTarget =
    typeof document !== 'undefined'
      ? ((triggerRef.current?.closest('dialog[open], [data-modal-portal-host="true"]') as Element | null) ?? document.body)
      : null;

  return (
    <div className={cx('lg-date-root', variant === 'inline' && 'is-inline')}>
      {name && <input type="hidden" name={name} value={currentVal} required={required} />}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel}
        disabled={disabled}
        className={cx(
          'lg-trigger',
          variant === 'inline' && 'is-inline',
          compact && 'is-compact',
          open && 'is-open',
          !currentVal && 'is-placeholder',
        )}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) setOpen((v) => !v);
        }}
      >
        <span className="lg-trigger-left">
          <span className="lg-trigger-text lg-tabular">{currentVal || placeholder}</span>
        </span>
        <span className="lg-chevron" aria-hidden="true">📅</span>
      </button>

      {open && !disabled && portalTarget &&
        createPortal(
          <div
            ref={popRef}
            className="lg-popover lg-cal-popover"
            data-floating-portal="true"
            role="dialog"
            aria-label={ariaLabel}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lg-cal-head">
              <button type="button" className="lg-cal-nav" aria-label="Previous month" onClick={() => setViewMonth((m) => shiftMonth(m, -1))}>
                ‹
              </button>
              <span className="lg-cal-title">{heading}</span>
              <button type="button" className="lg-cal-nav" aria-label="Next month" onClick={() => setViewMonth((m) => shiftMonth(m, 1))}>
                ›
              </button>
            </div>

            <div className="lg-cal-weekdays" aria-hidden="true">
              {WEEKDAYS.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </div>

            <div className="lg-cal-grid" role="grid">
              {cells.map((cell) => (
                <button
                  key={cell.date}
                  type="button"
                  role="gridcell"
                  aria-selected={cell.date === currentVal}
                  aria-label={cell.date}
                  className={cx(
                    'lg-cal-day',
                    !cell.inMonth && 'is-outside',
                    cell.date === today && 'is-today',
                    cell.date === currentVal && 'is-selected',
                  )}
                  onClick={() => commitDate(cell.date)}
                >
                  {cell.dayNum}
                </button>
              ))}
            </div>

            <div className="lg-cal-foot">
              <button type="button" className="lg-btn lg-btn-ghost lg-btn-sm" onClick={() => commitDate(today)}>
                Today
              </button>
              {!required && (
                <button type="button" className="lg-btn lg-btn-ghost lg-btn-sm" disabled={!currentVal} onClick={() => commitDate('')}>
                  Clear
                </button>
              )}
            </div>
          </div>,
          portalTarget,
        )}
    </div>
  );
}
