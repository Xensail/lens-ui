# Multi-Theme Accent Palettes (6 WCAG-Verified Presets)

All 6 themes share the same Light-Only Pearl Liquid Glass foundation (`tokens/tokens.json`), swapping only semantic accent variables and a subtle top-canvas mist harmonization via a single attribute:

```html
<html data-accent="citrus-lime">
```

## Theme Matrix

| Theme ID | Display Name | Primary Accent (`--lg-accent`) | Accessible Text/Icon (`--lg-accent-strong`) | Text on Accent Fill (`--lg-accent-on-fill`) | Soft Tint (`--lg-accent-soft`) | Best For |
|---|---|---|---|---|---|---|
| `citrus-lime` | **Citrus Lime** (柠檬绿) | `#84cc16` | `#46730c` | `#1a2e05` | `#f1fae3` | Original studio energy, creative AI workspaces, interactive learning hubs |
| `solar-orange` | **Solar Orange** (暖阳橙) | `#ff5a1f` | `#c2410c` | `#1f1108` | `#fff3ec` | High-energy operations consoles, executive KPI war rooms, delivery tracking |
| `glacier-blue` | **Glacier Blue** (冰川蓝) | `#2563eb` | `#1d4ed8` | `#ffffff` | `#eff6ff` | Enterprise SaaS, productivity workspaces, multi-team analytics |
| `emerald-mint` | **Emerald Mint** (翡翠青) | `#10b981` | `#047857` | `#052e16` | `#ecfdf5` | Finance, health metrics, sustainability/efficiency consoles, data quality |
| `royal-indigo` | **Royal Indigo** (星云靛) | `#4f46e5` | `#4338ca` | `#ffffff` | `#eef2ff` | AI agent studios, research labs, model evaluation & knowledge bases |
| `graphite-mono` | **Graphite Mono** (石墨极简) | `#181c22` | `#181c22` | `#ffffff` | `#f1f5f9` | Boardroom briefings, legal/compliance tools, Swiss editorial minimalism |

## Why Two Accent Tokens (`--lg-accent` vs `--lg-accent-strong`)?

Bright, joyful accents like **Citrus Lime (`#84cc16`)**, **Solar Orange (`#ff5a1f`)**, and **Emerald Mint (`#10b981`)** shine as graphic fills, progress rails, gauge arcs, and pill highlights—especially paired with dark ink (`--lg-accent-on-fill`). However, using raw `#84cc16` or `#10b981` directly for small text or thin icons on `#ffffff` fails WCAG 2.1 AA contrast (`< 4.5:1`).

Therefore, every theme splits accent usage into two disciplined tokens:
- **`--lg-accent`**: Graphic fills, brand mark circle, gauge/rail fill, pulsing dot, selected pill fills (always paired with `--lg-accent-on-fill` text).
- **`--lg-accent-strong`**: Text links, active navigation icon strokes, text inside `--lg-accent-soft` badges, and keyboard focus rings (`--lg-focus-ring`). Guaranteed `≥ 4.5:1` on both `#ffffff` and `--lg-accent-soft`.

## Adding a Custom Theme

1. Add a new entry under `"accents"` in `tokens/tokens.json` with all 13 accent keys (`accent`, `accent-strong`, `accent-hover`, `accent-on-fill`, `accent-soft`, `accent-soft-strong`, `accent-soft-border`, `accent-glow`, `focus-ring`, `chart-accent`, `surface-canvas-top`, `notch-plate-start`, `notch-plate-end`).
2. Run `npm run tokens:build`. The compiler automatically tests all 23 WCAG contrast pairs for your new theme and blocks compilation if any pair falls below `4.5:1` (text) or `3.0:1` (non-text UI/charts).
3. Activate via `document.documentElement.dataset.accent = 'your-theme-id'`.
