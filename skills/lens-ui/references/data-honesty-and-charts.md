# Data Honesty Contract & Executive Chart Selection

## 1. The Three-Layer Executive Reading Path

Every dashboard screen must answer an executive's question within 10 seconds without overwhelming them with noise:

1. **Layer 1 — 10-Second Conclusion (At Rest)**:
   - Use question-oriented or conclusion-oriented titles (e.g., *"On-time delivery rate across active sprints"* rather than *"Chart 1"*).
   - Pair every primary number with its **unit**, **observation window**, and **comparison or denominator** (e.g., `84.2% · 32 / 38 items · +6.4pp vs last cycle`).
2. **Layer 2 — Hover / Inline Breakdown (On Inspection)**:
   - Reveal formula definitions, sample size, contributor breakdown, or anomaly attribution on hover or via an opt-in subtle `ⓘ` provenance trigger.
3. **Layer 3 — Click Drilldown (On Action)**:
   - Clicking a metric card, chart sector, or gallery card navigates directly to the filtered operational list or opens the actionable detail modal.

## 2. Mandatory 8-State Honest Data Matrix

Never fabricate metrics or fall back to fake demo numbers in production mode. Every metric card and chart panel must explicitly render its real state:

| State | Visual Display | Required Behavior | Forbidden Behavior |
|---|---|---|---|
| `loading` | Fixed-height subtle pulse skeleton | Preserve layout height; show accessible loading label | Flashing `0` or placeholder numbers |
| `ready` (including real `0`) | Exact tabular value + unit + scope | Allow provenance inspection | Omitting unit or denominator |
| `empty` | `"No records in range"` | Offer filter reset action | Saying `"0% effectiveness"` |
| `not_connected` | `"Data source not connected"` | Show authorized connect action or setup hint | Silently falling back to sample data |
| `insufficient` | Explain missing sample/denominator | Degrade to raw count, text summary, or clean list | Forcing a chart from 1–2 points |
| `error` | `"Unable to load this panel"` | Provide scoped retry button; keep sibling panels intact | Blank page or silent failure |
| `stale` | Last valid value + warning badge + timestamp | Show `"Updated X ago"` + manual refresh | Labeling cached data as `"Live"` |
| `forbidden` | `"Restricted view"` | Hide metric values and record counts completely | Leaking totals in tooltips or DOM |

## 3. Chart Selection Matrix

Choose the chart geometry strictly from the data structure—never for decoration:

| Analytical Question / Data Shape | Recommended Visualization | Avoid / Fallback Rule |
|---|---|---|
| Single current value with no comparable history | `<MetricCard>` (number + unit + status) | Never invent a fake sparkline or trend arrow |
| Same metric across consistent time intervals | Smooth line chart (subtle area fill optional) | Break lines across missing periods—never fill `0` |
| Comparing categories | Sorted horizontal bars or ranked dot list | Always start value axes at `0` |
| Before vs. after change within categories | Dumbbell plot or paired bars | Never compute `% lift` if definitions changed |
| Mutually exclusive parts of a known whole | Segmented stacked bar or 360° Polar Matrix Ring | Never use pie charts for multi-select data |
| Two categorical dimensions | Color-stepped heat matrix with explicit values | Distinguish `no data` from `0` |
| Two numeric dimensions per entity | Scatter plot with clickable points + fallback table | Always label both axes with units |
| Schedule, milestones, and load balancing | Sleek borderless Gantt + `58px` sticky capacity strip | Never show arbitrary `% done` without a denominator |
| Exact lookup or multi-field triage | `<DataTable>` or `<CleanList>` | Do not force tabular operational data into a chart |

## 4. Analytical Integrity Guardrails

- **Activity ≠ Business Value**: Never equate message counts, click volume, or AI token consumption directly with ROI.
- **Hours Saved ≠ Cash Saved**: Report estimated hours separately from verified budget impact.
- **Visual Accessibility**: Every chart provides either direct value labels or a keyboard-accessible tabular summary; tooltips are supplementary, never the sole reading channel.
- **Zero Fake Telemetry**: Never render decorative SVG heartbeats, oscillating sine waves, or synthetic live-pulse counters.
