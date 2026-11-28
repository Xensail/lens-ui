import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ACCENT_THEMES, type AccentTheme, type AccentThemeOption } from './types';

export interface LiquidGlassThemeContextValue {
  accent: AccentTheme;
  setAccent: (next: AccentTheme) => void;
  themes: AccentThemeOption[];
}

const LiquidGlassThemeContext = createContext<LiquidGlassThemeContextValue>({
  accent: 'citrus-lime',
  setAccent: () => {},
  themes: ACCENT_THEMES,
});

export interface LiquidGlassProviderProps {
  defaultAccent?: AccentTheme;
  storageKey?: string;
  applyToDocument?: boolean;
  children: ReactNode;
}

export function LiquidGlassProvider({
  defaultAccent = 'citrus-lime',
  storageKey = 'lg-exec-accent',
  applyToDocument = true,
  children,
}: LiquidGlassProviderProps) {
  const [accent, setAccentState] = useState<AccentTheme>(() => {
    if (typeof window === 'undefined' || !storageKey) return defaultAccent;
    try {
      const saved = window.localStorage.getItem(storageKey) as AccentTheme | null;
      if (saved && ACCENT_THEMES.some((t) => t.id === saved)) return saved;
    } catch {
      // Ignore storage restrictions
    }
    return defaultAccent;
  });

  useEffect(() => {
    if (applyToDocument && typeof document !== 'undefined') {
      document.documentElement.dataset.accent = accent;
    }
    if (typeof window !== 'undefined' && storageKey) {
      try {
        window.localStorage.setItem(storageKey, accent);
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [accent, applyToDocument, storageKey]);

  const value = useMemo<LiquidGlassThemeContextValue>(
    () => ({ accent, setAccent: setAccentState, themes: ACCENT_THEMES }),
    [accent],
  );

  return (
    <LiquidGlassThemeContext.Provider value={value}>
      <div data-accent={accent}>{children}</div>
    </LiquidGlassThemeContext.Provider>
  );
}

export function useLiquidGlassTheme(): LiquidGlassThemeContextValue {
  return useContext(LiquidGlassThemeContext);
}
