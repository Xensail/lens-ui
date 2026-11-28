# Design Constitution — Liquid Glass Executive Clarity

This document defines the optical, typographic, spatial, and interaction principles of the **Lens UI** Liquid Glass design language.

## 1. Visual Philosophy: Light-Only Executive Clarity

- **Pure Light Canvas**: Designed intentionally for light-mode readability in daylight workspaces, conference rooms, and screen-shared reviews. The page canvas uses an airy pearl-sky vertical wash (`var(--lg-surface-canvas-top)` → `var(--lg-surface-canvas)` → `var(--lg-surface-canvas-bottom)`).
- **Primary Actions Stay Charcoal**: Primary CTAs always use deep charcoal (`#181c22`, `--lg-cta-bg`) with crisp white text. Secondary actions use elevated white-glass capsules.
- **Accent Restraint Rule**: The chosen accent theme (`citrus-lime`, `solar-orange`, `glacier-blue`, `emerald-mint`, `royal-indigo`, `graphite-mono`) is used with surgical restraint:
  - Brand mark emblem
  - Active navigation icon stroke
  - Focus rings and active progress tracks / milestone stations
  - Primary chart emphasis series and soft-tinted selected states (`--lg-accent-soft`)
  - **Never** paint every button, header banner, or status badge with the brand accent. Status colors (`success`, `warning`, `danger`, `info`) remain semantically separate.

## 2. Three-Layer Optical Glass Architecture

| Optical Layer | Purpose | Material Recipe | Radius |
|---|---|---|---|
| **Layer 1 · Pearl Canvas** | Full-viewport backdrop | Subtle vertical gradient (`--lg-surface-canvas-top` → `--lg-surface-canvas-bottom`) | `0` |
| **Layer 2 · Frosted Content Card** | Metrics, tables, workspaces, gallery cards | `rgba(255, 255, 255, 0.84–0.94)`, `1px solid var(--lg-border-default)`, top specular `inset 0 1px 0 rgba(255,255,255,0.92)`, soft ambient shadow `0 6px 20px rgba(15,23,42,0.045)` | `18–22px` |
| **Layer 3 · Floating Liquid Glass & Portals** | Topbar nav capsule, floating dropdowns, date pickers, centered modals | Topbar nav: `border: 0`, `rgba(255,255,255,0.62)`, `backdrop-filter: blur(28px) saturate(190%)`, specular `inset 0 1px 0.5px rgba(255,255,255,0.96)` + sliding white lens (`top: 4px; bottom: 4px`). Popovers: `rgba(255,255,255,0.97)`, `blur(24px) saturate(180%)`, `z-index: 9500`. | `999px` (nav) / `14px` (popover) / `22px` (modal) |

## 3. Viewport-Split Shell Geometry

- **Container**: `height: 100dvh; display: flex; flex-direction: column; overflow: hidden;`
- **Fixed Topbar**: Exactly `68px` tall (`14px` top + `40px` control row + `14px` bottom) separated from scrolling content by a `1px` hairline (`rgba(15, 23, 42, 0.065)`). Content scrolling beneath the header never bleeds through gaps between floating pills.
- **0px Edge Alignment**: Both `.lg-topbar-inner` and `.lg-viewport-inner` share `max-width: 1400px` and `24px` horizontal padding.
- **Symmetry**: Left brand pill, center navigation pill, and right utility controls share an exact `40px` height. All circular icon buttons use flex/grid optical centering and `1:1` aspect ratio.

## 4. Typography & Numeric Hygiene

- **Font Stack**: Native system precision without shipping bulky webfont binaries:
  `system-ui, -apple-system, BlinkMacSystemFont, "Avenir Next", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif`
- **Tabular Figures Everywhere**: Every KPI, table numeric column, percentage, date, timer, and chart axis MUST apply `font-variant-numeric: tabular-nums`.
- **Type Scale**:
  - Hero / Primary Metric: `28–32px`, weight `700`, `letter-spacing: -0.03em`
  - Modal / Page Title: `18–22px`, weight `700`, `letter-spacing: -0.02em`
  - Card Title: `14.5–16px`, weight `700`
  - Body: `14px` (`line-height: 1.55`); Dense table / control text: `13px`; Captions: `12px`; Micro badges: `11px` (never smaller than `10.5px` for readable data).

## 5. Micro-Motion & Accessibility

- **GPU-Composited Only**: Animate only `transform` and `opacity` (plus spring lens width/translate).
- **Optical Easing Curves**: `--lg-ease-standard: cubic-bezier(0.22, 1, 0.36, 1)` for popovers/cards; `--lg-ease-lens: cubic-bezier(0.34, 1.42, 0.64, 1)` for sliding segmented/nav lenses.
- **Reduced Motion**: Always honor `@media (prefers-reduced-motion: reduce)` by zeroing durations and pausing ambient pulses.
- **Contrast Floor**: Minimum `4.5:1` for text (normal and muted), `3.0:1` for focus rings, icons, and chart marks. Never communicate state solely via color—pair with dot, icon, or label.
- **Keyboard Discipline**: Every modal and popover supports `Escape` to close and returns focus to its trigger.

## 6. Hard Anti-Patterns (Strictly Forbidden)

1. **No hollow big-number cards**: Never place one bare metric inside a huge empty white box without context, unit, denominator, or drilldown.
2. **No double-bordered frames**: Never nest a bordered scroll container inside an identical bordered card (`.card > .table-scroll` double radius clash).
3. **No raw browser `<select>` or `<input type="date">`**: Native OS widgets destroy visual coherence and lack search for long lists.
4. **No broad global tag CSS**: Never write `svg { width: 16px }` or `.container button { ... }`—they silently crush charts and custom triggers. Always scope via classes or `:where(...)`.
5. **No internal ticket/debug jargon in UI copy**: Never expose internal engineering IDs (`entity_type_key`, `JIRA-999`, `sprint_flag`, `dev_mode`) in visible user strings.
6. **No unnecessary intermediate modals**: Clicking a task or entity row should navigate directly to its full workspace or open its primary detail modal—not an extra preview stub card.
7. **No progressive-form overload**: Creation modals ask ONLY for fields required at the current lifecycle stage; downstream fields stay hidden or collapsed until relevant.
