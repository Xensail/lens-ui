import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type InputHTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../types';

export interface CompactInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  compact?: boolean;
}

export function CompactInput({ compact = false, className, ...props }: CompactInputProps) {
  return (
    <input
      data-slot="compact-input"
      className={cx('lg-ctrl-input', compact && 'is-compact', className)}
      {...props}
    />
  );
}

export interface PopoverSelectOption {
  value: string;
  label: string;
  meta?: string;
  disabled?: boolean;
}

export interface PopoverSelectProps {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options: Array<string | PopoverSelectOption>;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  variant?: 'box' | 'inline';
  compact?: boolean;
  ariaLabel?: string;
}

function positionPopover(trigger: HTMLElement, pop: HTMLElement) {
  const rect = trigger.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const popRect = pop.getBoundingClientRect();
  const width = Math.max(rect.width, 180);
  const popH = popRect.height || 240;
  const spaceBelow = vh - rect.bottom - 10;
  const spaceAbove = rect.top - 10;
  const openAbove = spaceBelow < popH && spaceAbove > spaceBelow;
  const top = openAbove
    ? Math.max(8, rect.top - popH - 6)
    : Math.min(vh - popH - 8, rect.bottom + 6);
  const left = Math.min(Math.max(8, rect.left), Math.max(8, vw - Math.min(width, 360) - 8));

  pop.style.setProperty('--lg-pop-x', `${Math.round(left)}px`);
  pop.style.setProperty('--lg-pop-y', `${Math.round(top)}px`);
  pop.style.setProperty('--lg-pop-w', `${Math.round(width)}px`);
  pop.dataset.placement = openAbove ? 'top' : 'bottom';
}

/**
 * Zero-native-<select> Liquid Glass Portal selector.
 * Auto-enables top search when options.length > 8, auto-flips inside tight viewports,
 * and mounts inside open <dialog> elements so popovers never clip or lose click events.
 */
export function PopoverSelect({
  id,
  name,
  value,
  defaultValue = '',
  onChange,
  options,
  placeholder = 'Select…',
  searchable,
  disabled = false,
  variant = 'box',
  compact = false,
  ariaLabel,
}: PopoverSelectProps) {
  const isControlled = value !== undefined;
  const [internalVal, setInternalVal] = useState(defaultValue);
  const currentVal = isControlled ? value : internalVal;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightIdx, setHighlightIdx] = useState(0);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const normalized = useMemo<PopoverSelectOption[]>(
    () => options.map((opt) => (typeof opt === 'string' ? { value: opt, label: opt } : opt)),
    [options],
  );

  const showSearch = searchable ?? normalized.length > 8;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalized;
    return normalized.filter(
      (opt) => opt.label.toLowerCase().includes(q) || opt.value.toLowerCase().includes(q),
    );
  }, [normalized, query]);

  const selectedOption = normalized.find((o) => o.value === currentVal);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    setQuery('');
    if (returnFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
    }
  }, []);

  const commit = useCallback(
    (next: string) => {
      if (!isControlled) setInternalVal(next);
      onChange?.(next);
      closeMenu(true);
    },
    [isControlled, onChange, closeMenu],
  );

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !popRef.current) return;
    const sync = () => {
      if (triggerRef.current && popRef.current) positionPopover(triggerRef.current, popRef.current);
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
  }, [open, filtered.length]);

  useEffect(() => {
    if (!open) return;
    if (showSearch) requestAnimationFrame(() => searchRef.current?.focus());
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || popRef.current?.contains(target)) return;
      closeMenu(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeMenu(true);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightIdx((i) => Math.min(Math.max(0, filtered.length - 1), i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[highlightIdx] && !filtered[highlightIdx].disabled) {
        e.preventDefault();
        commit(filtered[highlightIdx].value);
      }
    };
    document.addEventListener('mousedown', onDown, true);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onDown, true);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open, showSearch, filtered, highlightIdx, commit, closeMenu]);

  const portalTarget =
    typeof document !== 'undefined'
      ? ((triggerRef.current?.closest('dialog[open], [data-modal-portal-host="true"]') as Element | null) ??
          document.body)
      : null;

  return (
    <div className={cx('lg-select-root', variant === 'inline' && 'is-inline')}>
      {name && <input type="hidden" name={name} value={currentVal} />}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        disabled={disabled}
        className={cx(
          'lg-trigger',
          variant === 'inline' && 'is-inline',
          compact && 'is-compact',
          open && 'is-open',
          !selectedOption && 'is-placeholder',
        )}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) {
            setHighlightIdx(0);
            setOpen((v) => !v);
          }
        }}
      >
        <span className="lg-trigger-left">
          <span className="lg-trigger-text">{selectedOption ? selectedOption.label : placeholder}</span>
        </span>
        <span className={cx('lg-chevron', open && 'is-open')} aria-hidden="true">▾</span>
      </button>

      {open && !disabled && portalTarget &&
        createPortal(
          <div
            ref={popRef}
            className="lg-popover"
            data-floating-portal="true"
            role="listbox"
            onClick={(e) => e.stopPropagation()}
          >
            {showSearch && (
              <div className="lg-pop-search-wrap">
                <input
                  ref={searchRef}
                  type="search"
                  className="lg-pop-search-input"
                  value={query}
                  placeholder="Search options…"
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightIdx(0);
                  }}
                />
              </div>
            )}
            <div className="lg-pop-list">
              {filtered.length === 0 ? (
                <div className="lg-dt-empty">No matching options</div>
              ) : (
                filtered.map((opt, idx) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    disabled={opt.disabled}
                    aria-selected={opt.value === currentVal}
                    className={cx(
                      'lg-pop-option',
                      idx === highlightIdx && 'is-highlighted',
                      opt.value === currentVal && 'is-selected',
                    )}
                    onMouseEnter={() => setHighlightIdx(idx)}
                    onClick={() => !opt.disabled && commit(opt.value)}
                  >
                    <span>{opt.label}</span>
                    {opt.value === currentVal ? <span aria-hidden="true">✓</span> : opt.meta ? <small>{opt.meta}</small> : null}
                  </button>
                ))
              )}
            </div>
          </div>,
          portalTarget,
        )}
    </div>
  );
}
