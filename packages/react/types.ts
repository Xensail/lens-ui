export type AccentTheme =
  | 'citrus-lime'
  | 'solar-orange'
  | 'glacier-blue'
  | 'emerald-mint'
  | 'royal-indigo'
  | 'graphite-mono';

export interface AccentThemeOption {
  id: AccentTheme;
  label: string;
  labelZh: string;
  swatch: string;
  strong: string;
  description: string;
}

export const ACCENT_THEMES: AccentThemeOption[] = [
  {
    id: 'citrus-lime',
    label: 'Citrus Lime',
    labelZh: '柠檬绿',
    swatch: '#84cc16',
    strong: '#46730c',
    description: 'Original studio lime accent with deep olive ink and pearl glass.',
  },
  {
    id: 'solar-orange',
    label: 'Solar Orange',
    labelZh: '暖阳橙',
    swatch: '#ff5a1f',
    strong: '#c2410c',
    description: 'Executive warm ember balanced against cool sky-mist glass.',
  },
  {
    id: 'glacier-blue',
    label: 'Glacier Blue',
    labelZh: '冰川蓝',
    swatch: '#2563eb',
    strong: '#1d4ed8',
    description: 'Crisp sapphire clarity for modern analytical workspaces.',
  },
  {
    id: 'emerald-mint',
    label: 'Emerald Mint',
    labelZh: '翡翠青',
    swatch: '#10b981',
    strong: '#047857',
    description: 'Calm precision for financial, health, and operations metrics.',
  },
  {
    id: 'royal-indigo',
    label: 'Royal Indigo',
    labelZh: '星云靛',
    swatch: '#4f46e5',
    strong: '#4338ca',
    description: 'Editorial AI studio & research console accent.',
  },
  {
    id: 'graphite-mono',
    label: 'Graphite Mono',
    labelZh: '石墨极简',
    swatch: '#181c22',
    strong: '#181c22',
    description: 'Swiss monochrome boardroom discipline.',
  },
];

export type MetricDataState =
  | 'ready'
  | 'loading'
  | 'empty'
  | 'not_connected'
  | 'insufficient'
  | 'error'
  | 'stale'
  | 'forbidden';

export type SemanticTone = 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export type PriorityLevel = 'p0' | 'p1' | 'p2' | 'p3';

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
