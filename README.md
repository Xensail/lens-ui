# Lens UI

> **Liquid Glass Light-Only Executive Design System · 6 WCAG-Verified Color Themes · Mandatory React Primitives · Cross-Agent `SKILL.md` · 5-Gate Anti-Regression UI Guard.**

[中文文档](./README.zh-CN.md) · [Live 6-Theme Showcase](https://xensail.github.io/lens-ui/) · [Portable Agent Skill](./skills/lens-ui/SKILL.md)

---

## Why Lens UI

Most AI-generated ("vibe-coded") dashboards and internal workspaces collapse into the same failure modes after three iterations:

- **Hollow KPI cards** dropping an isolated number into a giant white box with zero unit, denominator, or drilldown path.
- **Native OS form controls** (`<select>`, `<input type="date">`) leaking into polished layouts and breaking long-list search.
- **Dishonest data states** — flashing `0` while loading, inventing trendlines from single snapshots, or faking live telemetry waves.
- **Agent CSS drift** — broad `svg { width: 16px }` rules crushing charts, piling `!important` hacks, and breaking pages you already signed off on.

**Lens UI** packages a complete, **100% brand-neutral**, battle-tested solution as a **4-in-1 repository**:

1. **Multi-Theme Optical Token Engine (`tokens/` → `dist/`)** — 93 foundation tokens + **6 WCAG 2.1 AA/UI-verified accent themes** switchable via a single `data-accent` attribute.
2. **Portable Cross-Agent Skill (`skills/lens-ui/`)** — Self-contained `SKILL.md` + progressive-disclosure `references/` + native `plugin.json` & `rules/AGENTS.md` (works with Antigravity, Claude Code, Codex, and Cursor).
3. **Clean-Room React + TypeScript Primitives & Patterns (`packages/react/`)** — `ViewportSplitShell`, 6 mandatory primitives (zero native `<select>` / `type="date"`), and 5 executive patterns.
4. **Zero-Dependency 5-Gate Anti-Regression Guard (`guard/ui-guard.mjs`)** — Hard CI guardrails that stop Coding Agents from eroding UI craft.

---

## 6 Curated Accent Themes

All 6 presets preserve the same **Light-Only Pearl-Sky 3-Layer Liquid Glass** surfaces and deep-charcoal (`#181c22`) primary CTAs, while mathematically guaranteeing WCAG 2.1 contrast (`≥ 4.5:1` text, `≥ 3.0:1` icons/charts/focus rings):

| `data-accent` | Theme | Accent Fill | Accessible Text/Icon | Best Fit |
|---|---|---|---|---|
| `citrus-lime` *(default)* | **Citrus Lime** (柠檬绿) | `#84cc16` | `#46730c` | Original studio energy — creative workspaces & AI sandboxes |
| `solar-orange` | **Solar Orange** (暖阳橙) | `#ff5a1f` | `#c2410c` | Executive warmth — operations consoles & KPI war rooms |
| `glacier-blue` | **Glacier Blue** (冰川蓝) | `#2563eb` | `#1d4ed8` | Crisp sapphire clarity — enterprise SaaS & analytics |
| `emerald-mint` | **Emerald Mint** (翡翠青) | `#10b981` | `#047857` | Calm precision — finance, ops & quality tracking |
| `royal-indigo` | **Royal Indigo** (星云靛) | `#4f46e5` | `#4338ca` | Editorial sophistication — AI agent studios & research |
| `graphite-mono` | **Graphite Mono** (石墨极简) | `#181c22` | `#181c22` | Swiss monochrome — boardroom briefings & minimalist tools |

Switch themes at runtime with one attribute:

```html
<html data-accent="citrus-lime">
```

```js
document.documentElement.dataset.accent = 'solar-orange';
```

---

## Quick Start

### 1. Preview the Interactive 6-Theme Showcase (Zero Dependencies)

```bash
npm run showcase
# Opens at http://127.0.0.1:4173/showcase/index.html
```

Or enable **GitHub Pages** directly from the repository root (`index.html` routes cleanly to `showcase/index.html`).

### 2. Install as a Coding Agent Skill

Copy the self-contained skill directory into your preferred agent's skills root:

```bash
# Antigravity / Universal (.agents)
cp -r skills/lens-ui .agents/skills/

# Claude Code
cp -r skills/lens-ui .claude/skills/

# Codex
cp -r skills/lens-ui .codex/skills/

# Cursor
cp -r skills/lens-ui .cursor/skills/
```

### 3. Use the CSS Tokens & React Primitives

```tsx
import 'lens-ui/css';
import {
  LiquidGlassProvider,
  ViewportSplitShell,
  MetricCard,
  DataTable,
  PopoverSelect,
  DatePickerPopover,
  ModalShell,
} from './packages/react';
```

### 4. Enforce the 5-Gate Anti-Regression Guard in CI

```bash
node guard/ui-guard.mjs \
  --root . \
  --css dist/lens-ui.css \
  --src src \
  --tokens tokens/tokens.json \
  --manifest frozen-manifest.json \
  --important-ceiling 0
```

| Gate | What It Blocks |
|---|---|
| **Gate 1 · Frozen Module Lock** | Unauthorized edits to visually accepted files listed in `frozen-manifest.json` |
| **Gate 2 · Broad CSS Selector Ban** | Bare `svg {}` or unguarded `button {}` selectors that silently break charts/controls |
| **Gate 3 · `!important` Ratchet** | Any increase above your stylesheet's `!important` watermark ceiling |
| **Gate 4 · Native Control Ban** | Raw `<select>` and `<input type="date">` across `.ts/.tsx/.js/.jsx` |
| **Gate 5 · WCAG Contrast Gate** | Any accent or foundation color pair dropping below `4.5:1` (text) or `3.0:1` (UI/charts) |

---

## Repository Layout

```text
lens-ui/
├── LICENSE                                  # MIT License
├── plugin.json                              # Native Agent plugin manifest
├── rules/AGENTS.md                          # Drop-in workspace UI rules
├── tokens/
│   ├── tokens.json                          # Single source of truth (93 base tokens + 6 themes)
│   └── lens-ui.base.css                     # Pure var(--lg-*) optical & component stylesheet
├── dist/
│   ├── lens-ui.tokens.css                   # Generated CSS variables for all 6 themes
│   └── lens-ui.css                          # Complete drop-in stylesheet
├── skills/lens-ui/                          # 100% portable Coding Agent Skill
│   ├── SKILL.md
│   ├── references/                          # Design constitution, palettes, primitives, charts, scenarios
│   └── scripts/ui-guard.mjs
├── packages/react/                          # Clean-room React + TypeScript primitives & patterns
├── guard/                                   # Standalone ui-guard CLI, freeze manifest & ESLint rules
├── showcase/                                # Zero-build 6-theme interactive playground (GitHub Pages ready)
└── scripts/                                 # Token compiler, clean-room auditor & full test suite
```

## Verification

```bash
npm run check
```

## License

[MIT](./LICENSE)
