import type { ReactNode } from 'react';
import { cx } from '../types';

export interface FilterPillItem<T extends string = string> {
  key: T;
  label: string;
  count?: number;
  icon?: ReactNode;
}

export interface FilterPillsProps<T extends string = string> {
  items: FilterPillItem<T>[];
  value: T;
  onChange: (next: T) => void;
  tone?: 'charcoal' | 'accent';
  ariaLabel?: string;
}

export function FilterPills<T extends string = string>({
  items,
  value,
  onChange,
  tone = 'charcoal',
  ariaLabel,
}: FilterPillsProps<T>) {
  return (
    <div className="lg-pills-row" role="group" aria-label={ariaLabel}>
      {items.map((item) => {
        const active = item.key === value;
        return (
          <button
            key={item.key}
            type="button"
            aria-pressed={active}
            className={cx('lg-pill-btn', tone === 'accent' && 'is-accent', active && 'is-active')}
            onClick={() => onChange(item.key)}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.count !== undefined && <span className="lg-pill-count">{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export interface SegmentedControlProps<T extends string = string> {
  items: FilterPillItem<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}

export function SegmentedControl<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <div className="lg-seg-bar" role="tablist" aria-label={ariaLabel}>
      {items.map((item) => {
        const active = item.key === value;
        return (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={cx('lg-seg-btn', active && 'is-active')}
            onClick={() => onChange(item.key)}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.count !== undefined && <span className="lg-pill-count">{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
