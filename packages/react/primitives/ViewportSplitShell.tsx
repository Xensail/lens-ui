import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { cx } from '../types';

export interface ShellNavItem {
  key: string;
  label: string;
  icon?: ReactNode;
}

export interface ViewportSplitShellProps {
  brandMark?: ReactNode;
  brandTitle: string;
  brandTag?: string;
  navItems: ShellNavItem[];
  activeNavKey: string;
  onNavigate: (key: string) => void;
  actions?: ReactNode;
  children: ReactNode;
}

/**
 * 100dvh Viewport-Split Shell with a 68px symmetric floating Liquid Glass topbar,
 * borderless sliding glass lens indicator, and independent scrolling content viewport.
 */
export function ViewportSplitShell({
  brandMark,
  brandTitle,
  brandTag,
  navItems,
  activeNavKey,
  onNavigate,
  actions,
  children,
}: ViewportSplitShellProps) {
  const navRef = useRef<HTMLElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const syncLens = () => {
      const nav = navRef.current;
      const lens = lensRef.current;
      if (!nav || !lens) return;
      const activeEl = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (!activeEl) return;
      lens.style.setProperty('--lg-lens-x', `${activeEl.offsetLeft}px`);
      lens.style.setProperty('--lg-lens-w', `${activeEl.offsetWidth}px`);
    };

    syncLens();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncLens) : null;
    if (ro && navRef.current) ro.observe(navRef.current);
    window.addEventListener('resize', syncLens);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncLens);
    };
  }, [activeNavKey, navItems]);

  return (
    <div className="lg-shell">
      <header className="lg-topbar">
        <div className="lg-topbar-inner">
          <div className="lg-brand-pill">
            {brandMark && <span className="lg-brand-mark" aria-hidden="true">{brandMark}</span>}
            <span className="lg-brand-title">{brandTitle}</span>
            {brandTag && <span className="lg-brand-tag">{brandTag}</span>}
          </div>

          <nav ref={navRef} className="lg-nav-pill" aria-label="Primary navigation">
            <span ref={lensRef} className="lg-nav-lens" aria-hidden="true" />
            {navItems.map((item) => {
              const active = item.key === activeNavKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  className={cx('lg-nav-item', active && 'is-active')}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onNavigate(item.key)}
                >
                  {item.icon && <span className="lg-nav-icon" aria-hidden="true">{item.icon}</span>}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="lg-topbar-actions">{actions}</div>
        </div>
      </header>

      <main className="lg-viewport-scroll" tabIndex={-1}>
        <div className="lg-viewport-inner">{children}</div>
      </main>
    </div>
  );
}
