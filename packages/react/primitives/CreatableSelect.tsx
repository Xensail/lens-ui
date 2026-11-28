import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../types';
import type { PopoverSelectOption } from './PopoverSelect';

export interface CreatableSelectProps {
  value: string;
  onChange: (nextValue: string) => void;
  options: Array<string | PopoverSelectOption>;
  onCreateOption?: (newLabel: string) => void;
  placeholder?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Searchable combobox that lets users select an existing option or create a new
 * taxonomy item inline (`+ Create "..."`) without breaking form flow.
 */
export function CreatableSelect({
  value,
  onChange,
  options,
  onCreateOption,
  placeholder = 'Select or type to create…',
  disabled = false,
  ariaLabel,
}: CreatableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const [extras, setExtras] = useState<PopoverSelectOption[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  const merged = useMemo<PopoverSelectOption[]>(() => {
    const map = new Map<string, PopoverSelectOption>();
    for (const raw of options) {
      const opt = typeof raw === 'string' ? { value: raw, label: raw } : raw;
      if (opt.value && !map.has(opt.value)) map.set(opt.value, opt);
    }
    for (const opt of extras) {
      if (opt.value && !map.has(opt.value)) map.set(opt.value, opt);
    }
    if (value && !map.has(value)) map.set(value, { value, label: value });
    return [...map.values()];
  }, [options, extras, value]);

  const trimmed = query.trim();
  const lower = trimmed.toLowerCase();
  const filtered = useMemo(
    () => (lower ? merged.filter((o) => o.label.toLowerCase().includes(lower) || o.value.toLowerCase().includes(lower)) : merged),
    [merged, lower],
  );
  const hasExact = Boolean(trimmed) && merged.some((o) => o.value.toLowerCase() === lower || o.label.toLowerCase() === lower);

  useEffect(() => {
    if (!open || !rootRef.current || !popRef.current) return;
    const sync = () => {
      if (!rootRef.current || !popRef.current) return;
      const rect = rootRef.current.getBoundingClientRect();
      popRef.current.style.setProperty('--lg-pop-x', `${Math.round(rect.left)}px`);
      popRef.current.style.setProperty('--lg-pop-y', `${Math.round(rect.bottom + 6)}px`);
      popRef.current.style.setProperty('--lg-pop-w', `${Math.round(Math.max(rect.width, 200))}px`);
    };
    sync();
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (rootRef.current?.contains(target) || popRef.current?.contains(target)) return;
      setOpen(false);
      setQuery(value);
    };
    document.addEventListener('mousedown', onDown, true);
    window.addEventListener('resize', sync);
    window.addEventListener('scroll', sync, true);
    return () => {
      document.removeEventListener('mousedown', onDown, true);
      window.removeEventListener('resize', sync);
      window.removeEventListener('scroll', sync, true);
    };
  }, [open, value, filtered.length]);

  const pick = (nextVal: string) => {
    setQuery(nextVal);
    setOpen(false);
    onChange(nextVal);
  };

  const createAndPick = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    setExtras((prev) => (prev.some((x) => x.value === clean) ? prev : [...prev, { value: clean, label: clean }]));
    onCreateOption?.(clean);
    pick(clean);
  };

  const portalTarget =
    typeof document !== 'undefined'
      ? ((rootRef.current?.closest('dialog[open], [data-modal-portal-host="true"]') as Element | null) ?? document.body)
      : null;

  return (
    <div ref={rootRef} className="lg-select-root">
      <input
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-label={ariaLabel}
        disabled={disabled}
        className="lg-ctrl-input"
        placeholder={placeholder}
        value={open ? query : (merged.find((o) => o.value === value)?.label ?? value)}
        onFocus={() => {
          if (!disabled) {
            setOpen(true);
            setQuery(value);
          }
        }}
        onChange={(e) => {
          setQuery(e.target.value);
          if (!open) setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
            setQuery(value);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            if (!trimmed) pick('');
            else if (hasExact) {
              const found = merged.find((o) => o.value.toLowerCase() === lower || o.label.toLowerCase() === lower);
              if (found) pick(found.value);
            } else {
              createAndPick(trimmed);
            }
          }
        }}
      />

      {open && !disabled && portalTarget &&
        createPortal(
          <div ref={popRef} className="lg-popover" data-floating-portal="true" role="listbox">
            <div className="lg-pop-list">
              {filtered.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={opt.value === value}
                  className={cx('lg-pop-option', opt.value === value && 'is-selected')}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(opt.value);
                  }}
                >
                  <span>{opt.label}</span>
                  {opt.value === value && <span aria-hidden="true">✓</span>}
                </button>
              ))}
              {trimmed && !hasExact && (
                <button
                  type="button"
                  className="lg-pop-create"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    createAndPick(trimmed);
                  }}
                >
                  <span>+ Create “{trimmed}”</span>
                </button>
              )}
            </div>
          </div>,
          portalTarget,
        )}
    </div>
  );
}
