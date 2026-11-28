# Mandatory 6 Shared Primitives & Shell Contract

Page components (`src/pages/*`) should ONLY compose page templates and shared primitives while passing typed data. Visual tokens, spacing, focus states, and floating Portals belong strictly in the shared primitive layer.

## 0. `<ViewportSplitShell>`
- **Purpose**: Locks the `68px` floating Liquid Glass header above an independent `100dvh` scroll container.
- **Props**: `brand`, `navItems`, `activeNavKey`, `onNavigate`, `actions` (right-side theme switcher / notifications / settings), `children`.
- **Details**: Uses a ResizeObserver / layout measurement to animate `.lg-nav-lens` cleanly behind the active `aria-current="page"` item with zero double borders.

## 1. `<DataTable>` & `<DataTableShell>`
- **Purpose**: Single-layer frosted card table replacing hand-rolled `<table>` markup.
- **Visual Spec**:
  - Single outer radius (`20px`)—no nested inner scroll card borders.
  - Header band `#f8fafc`, `padding: 13px 16px`; body cells `padding: 14px 16px` (`10px 16px` in `dense` mode); first and last columns `20px` outer padding.
  - Left-aligned text by default; `numeric` columns apply `tabular-nums` and optional right alignment.
  - One atomic data field per column; never leak internal database UUIDs.
- **Built-In Behavior**: Automatic sticky header when `rows.length > 15`; automatic client-side pagination when `rows.length > 30` (or explicit `pageSize`); honest centered `emptyText`.

## 2. `<CompactInput>`, `<PopoverSelect>`, `<CreatableSelect>`, `<DatePickerPopover>`
- **Hard Ban**: Raw `<select>` and `<input type="date">` are strictly prohibited across `src/`.
- **`<PopoverSelect>`**:
  - `34px` quiet trigger (`30px` compact, `28px` inline).
  - Renders a `14px`-radius frosted Portal menu (`data-floating-portal="true"`, `z-index: 9500`) mounted into the nearest open `<dialog>` or `document.body` so popovers inside modals remain clickable and never clip.
  - Automatic viewport flip (opens upward if bottom space is tight).
  - Automatic top search box when `options.length > 8` (or `searchable={true}`).
  - Full keyboard support (`ArrowDown`, `ArrowUp`, `Enter`, `Escape`).
- **`<CreatableSelect>`**:
  - Searchable combobox for open taxonomies (tags, categories, providers, teams).
  - Typing a non-matching term surfaces `+ Create "Term"` and invokes `onCreateOption(term)` so callers can persist it cleanly.
- **`<DatePickerPopover>`**:
  - Shares the exact `14px` Portal popover shell and smart auto-flip.
  - `7`-column Monday-first calendar grid with `aspect-ratio: 1 / 1` circular day buttons, accent ring for Today, charcoal circle for Selected, plus `Today` and `Clear` footer controls.

## 3. `<ModalShell>` & `<ModalGrid>`
- **Purpose**: Single unified viewport-centered modal (`sm: 460px`, `md: 620px`, `lg: 820px`, `xl: 1040px`) replacing inconsistent side drawers.
- **Visual Spec**: `22px` border radius, `rgba(15,23,42,0.28)` `blur(8px)` backdrop, clean header with circular close button, scrollable body, sticky right-aligned footer (`Secondary` + charcoal `Primary`).
- **`<ModalGrid>`**: 2-column compact responsive form grid (`1fr 1fr`, collapsing to `1fr` below `960px`).
- **Accessibility**: `Escape` to close, backdrop click close, focus restoration to the invoking trigger.

## 4. `<MetricCard>`
- **Purpose**: High-insight executive KPI tile implementing the 8-State Honest Data Contract.
- **Props**: `label`, `value`, `unit`, `sub`, `state` (`'ready' | 'loading' | 'empty' | 'not_connected' | 'insufficient' | 'error' | 'stale' | 'forbidden'`), `trend`, `trendTone`, `updatedAt`, `sourceNote`, `active`, `onClick`.
- **Rule**: Never display `0` while `loading`, never display `"0 impact"` when `empty`, and never show numbers when `forbidden`.

## 5. `<FilterPills>` & `<SegmentedControl>`
- **Purpose**: Unified filtering and mode switching without noisy rainbow color strips.
- **`<FilterPills>`**: White-glass pills with deep charcoal active state (optional `accent` variant for secondary orthogonal filters).
- **`<SegmentedControl>`**: `role="tablist"` segmented capsule with crisp elevated white active segment.

## 6. `<CleanList>` & `<CleanListItem>`
- **Purpose**: Minimalist hairline high-density list for tasks, notifications, approvals, and activity feeds.
- **Visual Spec**: One item per row, `1px` hairline divider (`--lg-border-hairline`), `7px` semantic status dot, truncated single-line title + muted metadata + right trailing slot. Zero outer card borders per row.
