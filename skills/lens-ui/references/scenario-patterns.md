# Multi-Scenario UI Patterns

This design language has been battle-tested across multiple application scenarios. Reuse these concrete compositions rather than reinventing layouts per project.

## Scenario 1 — Personal & Team Workspace Home
**Goal**: Give an individual contributor or team lead an immediate morning cockpit without dashboard clutter.
- **Layout**: 3-column balanced top deck (`420px / 1fr / 330px`, stacking cleanly to 1 column below `1100px`) inside soft tactile trays (`.lg-card-tray`).
- **Left Column — Neutral Concave-Notch Profile Card + Workload Gauge**:
  - Top-right concave accent plate (`.lg-notch-plate`) holding a clean geometric monogram or abstract prism (never company-specific mascots/logos).
  - Side-by-side **Semi-Circular Workload Gauge** (with hover breakdown popover listing top workload drivers) and **Weekly Allocation Track Bars** (striped rails with crisp rounded segments).
  - Bottom **History Capsule** showing quarterly micro-dot activity that opens a timeline review modal on click.
- **Middle Column — Clean Checklist Stream**:
  - Header with count pill, filter pills, and `+` circular quick-add button.
  - Scrollable `<CleanList>` rows with circular `16px` checkmarks, semantic priority dots, and hover-revealed actions.
- **Right Column — Interactive Mini Calendar**:
  - Clean 7-column circular day selector paired with the day's chronological agenda stream below.

## Scenario 2 — Executive Overview & Portfolio Gallery
**Goal**: Combine macro health signals with instant one-click entry into domain workspaces.
- **Top Strip**: 4-column `<MetricCard>` row following the 8-state honest data contract.
- **Macro Visualization Row**:
  - **Pure-White 360° Polar Matrix Ring**: Radial dot-matrix sectors grouped by domain/team. Hovering or clicking a sector dims non-selected sectors (`opacity: 0.24`), scales the active sector (`1.035`), updates the center KPI readout, and surfaces a direct *"Enter workspace →"* accent pill.
  - **Paired Summary / Milestone Panel**: Houses the **3-Station Dynamic Milestone Rail** (`.lg-rail-wrap` — completed stations filled with `--lg-accent`, active station ringed with a soft accent halo).
- **Equal-Height Bento Gallery Grid**:
  - Responsive grid (`repeat(auto-fill, minmax(300px, 1fr))`) where every card stays strictly equal height:
    1. `16:10` cover visual slot with top-right frosted status pill.
    2. Single-line bold title (zero duplicate parent category labels).
    3. 3-up micro-metric cells (`tabular-nums`).
    4. Fixed `26px` single-row clipped tag/workflow chip strip (prevents card height drift).
    5. Pinned footer with overlapping avatar stack and deep-charcoal enter capsule.

## Scenario 3 — Planning, Scheduling & Gantt Capacity Control
**Goal**: Keep multi-week schedules readable while exposing resource overload in real time.
- **58px Sticky Capacity Strip (`.lg-capacity-strip`)**:
  - Real-time histogram weekly load bars pinned to the top of the schedule viewport.
  - **Quiet-by-default rule**: Weeks under `80%` load remain calm neutral slate (`--lg-ramp-2`); weeks `80–100%` highlight in `--lg-accent`; overloaded weeks (`>100%`) alert in `--lg-status-danger` with explicit hour badges.
- **Sleek Borderless Timeline Bars**:
  - `21px` tall, `border: 0`, generous pill radius, subtle pastel fills paired with high-contrast ink labels, plus stepped **PrioritySignal** bars (`P0`–`P3`) in the left task column.

## Scenario 4 — Workflow Studio, Variant Comparison & Vector Export
**Goal**: Make complex multi-step processes legible both on screen and in printed A3/A4 briefings.
- **Orthogonal Dual-Axis Filter Bar**:
  - Row 1 filters by **Module / Functional Axis** (charcoal active pill).
  - Row 2 filters by **Team / Region Variant Axis** (theme accent active pill).
- **Compact Execution-Mode Step Accordion**:
  - Each step row carries a `2.5px` left color stripe encoding execution mode (`human`, `ai_assisted`, `tool`, `system`) and expands in place to reveal inputs, rules, and exceptions.
- **Serpentine Auto-Wrap & Pure Vector Export**:
  - Wrap long process flows into rows of at most 4 columns with obstacle-aware orthogonal routing so canvases never explode horizontally.
  - Export diagrams as pure inline SVG (zero `<foreignObject>` to avoid browser canvas tainting and blurry raster text) targeting A3/A4 print frames and 300 DPI PNG.

## Scenario 5 — Interactive Workshops, Knowledge Hubs & Onboarding Pages
**Goal**: Apply the same calm executive craft to interactive learning, pre-study portals, and toolboxes.
- Reuse `.lg-shell` + `<SegmentedControl>` for view modes (`Path / Domain / Timeline`), `<MetricCard>` for honest progress tracking, `<MilestoneRail>` for module completion, and `<CleanList>` for hands-on task checklists.
- Keep interactive sandboxes inside Layer 2 frosted cards with immediate visual feedback and zero marketing fluff.
