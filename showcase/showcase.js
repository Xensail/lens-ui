/**
 * Liquid Glass Executive UI — Zero-Build Interactive Live Showcase
 * Pure vanilla ES Module (zero frameworks, zero external CDN dependencies).
 */

const THEMES = [
  { id: 'citrus-lime', label: 'Citrus Lime', zh: '柠檬绿', desc: 'Original studio lime accent with deep olive ink & cool pearl glass.', accent: '#84cc16', strong: '#46730c', soft: '#f1fae3' },
  { id: 'solar-orange', label: 'Solar Orange', zh: '暖阳橙', desc: 'Executive warm ember balanced against crisp sky-mist glass.', accent: '#ff5a1f', strong: '#c2410c', soft: '#fff3ec' },
  { id: 'glacier-blue', label: 'Glacier Blue', zh: '冰川蓝', desc: 'Crisp sapphire precision for enterprise workspaces.', accent: '#2563eb', strong: '#1d4ed8', soft: '#eff6ff' },
  { id: 'emerald-mint', label: 'Emerald Mint', zh: '翡翠青', desc: 'Calm clinical & financial precision with deep pine readability.', accent: '#10b981', strong: '#047857', soft: '#ecfdf5' },
  { id: 'royal-indigo', label: 'Royal Indigo', zh: '星云靛', desc: 'Composed editorial AI studio & research console tone.', accent: '#4f46e5', strong: '#4338ca', soft: '#eef2ff' },
  { id: 'graphite-mono', label: 'Graphite Mono', zh: '石墨极简', desc: 'Swiss monochrome discipline for boardrooms & briefings.', accent: '#181c22', strong: '#181c22', soft: '#f1f5f9' },
];

const state = {
  accent: 'citrus-lime',
  tab: 'home',
  workloadPct: 82,
  taskFilter: 'all',
  tasks: [
    { id: 't1', title: 'Audit Q4 Billing API contract & retry budget', meta: 'Atlas Billing · Today 16:00', tone: 'accent', done: false },
    { id: 't2', title: 'Approve vector export layout for executive review', meta: 'Meridian Data · Tomorrow', tone: 'info', done: false },
    { id: 't3', title: 'Rebalance Sprint 14 frontend capacity above 80%', meta: 'Delivery Ops · Thu', tone: 'warning', done: false },
    { id: 't4', title: 'Verify 5-gate UI guard across 6 theme presets', meta: 'Design Systems · Done', tone: 'success', done: true },
  ],
  selectedDay: 18,
  metricState: 'ready',
  polarSector: null,
  milestoneStage: 1,
  tableQuery: '',
  tableFilter: 'all',
  tablePage: 1,
  selectedOwner: 'Maya Lin',
  selectedCategory: 'Design System',
  creatableOptions: ['Design System', 'Analytics Core', 'Workflow Engine', 'Agent Guardrail', 'Docs Portal'],
  selectedDate: '2026-11-28',
  selectedPriority: 'p1',
  modalOpen: false,
  rebalanced: false,
  axisModule: 'all',
  axisRegion: 'global',
  expandedStep: 's2',
  openPopover: null,
};

const OWNERS = [
  'Maya Lin', 'Devon Park', 'Sora Takahashi', 'Elena Rostova', 'Lucas Meyer',
  'Priya Nair', 'Hannah Brooks', 'Noah Alvarez', 'Chloe Bennett', 'Tariq Hassan',
];

const TABLE_ROWS = [
  { id: 'REQ-101', title: 'Multi-theme token compiler & WCAG gate', domain: 'Design System', priority: 'p0', status: 'Active', tone: 'accent', hours: '18h', updated: '2026-11-28' },
  { id: 'REQ-102', title: 'Zero-native Portal PopoverSelect & DatePicker', domain: 'Design System', priority: 'p1', status: 'Verified', tone: 'success', hours: '14h', updated: '2026-11-27' },
  { id: 'REQ-103', title: '8-State honest KPI card degradation matrix', domain: 'Analytics Core', priority: 'p1', status: 'Active', tone: 'info', hours: '12h', updated: '2026-11-26' },
  { id: 'REQ-104', title: '58px sticky capacity strip for multi-team Gantt', domain: 'Workflow Engine', priority: 'p2', status: 'Review', tone: 'warning', hours: '16h', updated: '2026-11-25' },
  { id: 'REQ-105', title: 'Serpentine 4-col flow layout + pure SVG export', domain: 'Workflow Engine', priority: 'p1', status: 'Active', tone: 'accent', hours: '22h', updated: '2026-11-24' },
  { id: 'REQ-106', title: '5-Gate CI anti-regression guard CLI', domain: 'Agent Guardrail', priority: 'p0', status: 'Verified', tone: 'success', hours: '10h', updated: '2026-11-23' },
  { id: 'REQ-107', title: 'Equal-height portfolio gallery cards', domain: 'Docs Portal', priority: 'p3', status: 'Draft', tone: 'default', hours: '8h', updated: '2026-11-22' },
];

const POLAR_SECTORS = [
  { id: 'atlas', label: 'Atlas Billing', pct: 91, total: 34, p0: 14, l2: 12, l1: 6, l0: 2 },
  { id: 'pulse', label: 'Pulse Support', pct: 78, total: 28, p0: 9, l2: 11, l1: 5, l0: 3 },
  { id: 'meridian', label: 'Meridian Data', pct: 86, total: 32, p0: 13, l2: 10, l1: 6, l0: 3 },
  { id: 'beacon', label: 'Beacon Ops', pct: 64, total: 24, p0: 6, l2: 8, l1: 6, l0: 4 },
  { id: 'verge', label: 'Verge Studio', pct: 83, total: 30, p0: 11, l2: 10, l1: 6, l0: 3 },
  { id: 'orbit', label: 'Orbit Cloud', pct: 72, total: 26, p0: 8, l2: 9, l1: 5, l0: 4 },
];

const WORKFLOW_STEPS = [
  { id: 's1', title: 'Ingest source specifications & validate schema', exec: 'system', module: 'intake', region: 'global', mins: '2m', detail: 'Deterministic parser validates required fields and extracts verbatim references before any model call.' },
  { id: 's2', title: 'Synthesize draft plan & surface edge anomalies', exec: 'ai', module: 'intake', region: 'apac', mins: '15m', detail: 'Model proposes structured updates and flags ambiguous thresholds for 10-second human review.' },
  { id: 's3', title: 'Run deterministic policy & contrast audit', exec: 'tool', module: 'verify', region: 'eu', mins: '1m', detail: 'Zero-LLM verification checks schema enums, WCAG contrast ratios, and forbidden native controls.' },
  { id: 's4', title: 'Human calibration sign-off & atomic publish', exec: 'human', module: 'verify', region: 'global', mins: '5m', detail: 'Operator reviews only flagged exceptions, approves atomically, and retains single-step undo.' },
];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (str) => String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function prioritySvg(level) {
  const bars = { p0: 4, p1: 3, p2: 2, p3: 1 }[level] || 2;
  const label = { p0: 'Urgent', p1: 'High', p2: 'Medium', p3: 'Low' }[level] || 'Medium';
  const rects = [0, 1, 2, 3]
    .map((i) => `<rect x="${i * 3.5}" y="${12 - (3 + i * 2.5)}" width="2.4" height="${3 + i * 2.5}" rx="1" fill="currentColor" opacity="${i < bars ? 1 : 0.22}"/>`)
    .join('');
  return `<span class="lg-prio-badge" data-level="${level}"><svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">${rects}</svg><span>${label}</span></span>`;
}

function setAccent(themeId) {
  state.accent = themeId;
  document.documentElement.dataset.accent = themeId;
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  $('#active-theme-badge').textContent = `${theme.label} · ${theme.zh}`;
  renderThemeDock();
  if (state.tab === 'tokens') renderStage();
}

function syncNavLens() {
  const nav = $('#main-nav');
  const lens = $('#nav-lens');
  const active = nav.querySelector('[aria-current="page"]');
  if (!active || !lens) return;
  lens.style.setProperty('--lg-lens-x', `${active.offsetLeft}px`);
  lens.style.setProperty('--lg-lens-w', `${active.offsetWidth}px`);
}

function renderThemeDock() {
  const dock = $('#theme-dock');
  dock.innerHTML = THEMES.map((t) => `
    <button
      type="button"
      class="sc-theme-dot"
      data-accent="${t.id}"
      data-swatch="${t.id}"
      title="${t.label} (${t.zh})"
      aria-label="Theme: ${t.label}"
      aria-pressed="${state.accent === t.id}"
    ></button>
  `).join('');
  $$('.sc-theme-dot', dock).forEach((btn) => {
    btn.addEventListener('click', () => setAccent(btn.dataset.swatch));
  });
}

function renderHome() {
  const pct = state.workloadPct;
  const tone = pct > 100 ? 'danger' : pct >= 80 ? 'warning' : 'success';
  const verdict = pct > 100 ? 'Overloaded' : pct >= 80 ? 'Near peak' : 'Balanced';
  const r = 56;
  const half = Math.PI * r;
  const offset = half * (1 - Math.min(100, pct) / 100);
  const strokeColor = tone === 'danger' ? 'var(--lg-status-danger)' : tone === 'warning' ? 'var(--lg-accent)' : 'var(--lg-accent-strong)';

  const filteredTasks = state.tasks.filter((t) =>
    state.taskFilter === 'all' ? true : state.taskFilter === 'open' ? !t.done : t.done
  );

  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const agenda = [
    { time: '10:00', title: 'Design System Token Review', tag: 'accent' },
    { time: '14:30', title: 'Q4 Capacity & Sprint Rebalance', tag: 'info' },
    { time: '16:30', title: 'UI Guard Release Sign-off', tag: 'success' },
  ];

  return `
    <div class="sc-section-head">
      <div>
        <h1>Workspace Home · Cockpit Pattern</h1>
        <p>Neutral concave-notch header (zero company mascot), semi-circular workload gauge, clean checklist &amp; circular calendar.</p>
      </div>
      <div class="sc-row-flex">
        <button type="button" class="lg-btn lg-btn-secondary" data-action="open-modal">Open Centered Modal</button>
        <button type="button" class="lg-btn lg-btn-primary" data-action="cycle-theme">Cycle Accent Theme →</button>
      </div>
    </div>

    <div class="sc-home-grid">
      <div class="sc-col-stack">
        <div class="lg-notch-card">
          <div class="lg-notch-plate" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" stroke-width="1.8" fill="none"/>
              <circle cx="12" cy="12" r="3" fill="currentColor"/>
            </svg>
          </div>
          <div style="padding-right: 92px; margin-bottom: 12px;">
            <div class="lg-card-sub">Saturday · Nov 28 · Focus Mode</div>
            <h2 class="lg-card-title" style="font-size: 19px; margin-top: 2px;">Good evening, Alex</h2>
          </div>

          <div class="sc-stats-2">
            <div class="sc-inner-glass">
              <div class="sc-between">
                <span class="lg-mc-label">Weekly Load</span>
                <span class="lg-status-pill" data-tone="${tone}"><span class="lg-status-dot"></span>${verdict}</span>
              </div>
              <div class="sc-gauge-box">
                <svg width="144" height="82" viewBox="0 0 144 82" aria-label="Workload ${pct}%">
                  <path d="M 16 74 A 56 56 0 0 1 128 74" fill="none" stroke="var(--lg-surface-subtle)" stroke-width="11" stroke-linecap="round"/>
                  <path d="M 16 74 A 56 56 0 0 1 128 74" fill="none" stroke="${strokeColor}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${half.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
                </svg>
                <div class="sc-gauge-center">
                  <div class="sc-gauge-num">${pct}%</div>
                  <div class="lg-card-sub lg-tabular">${((pct / 100) * 40).toFixed(1)}h / 40h</div>
                </div>
              </div>
              <input class="sc-slider" type="range" min="35" max="118" value="${pct}" id="workload-slider" aria-label="Adjust simulated workload" />
            </div>

            <div class="sc-inner-glass">
              <div class="sc-between">
                <span class="lg-mc-label">Time Allocation</span>
                <span class="lg-card-sub lg-tabular">40h cap</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
                <div class="sc-alloc-row"><span>Core Build</span><span class="sc-alloc-rail"><i class="sc-alloc-fill" style="width:72%"></i></span><span class="lg-tabular">16h</span></div>
                <div class="sc-alloc-row"><span>AI Protos</span><span class="sc-alloc-rail"><i class="sc-alloc-fill is-accent" style="width:58%"></i></span><span class="lg-tabular">11h</span></div>
                <div class="sc-alloc-row"><span>Reviews</span><span class="sc-alloc-rail"><i class="sc-alloc-fill is-info" style="width:36%"></i></span><span class="lg-tabular">8h</span></div>
                <div class="sc-alloc-row"><span>Syncs</span><span class="sc-alloc-rail"><i class="sc-alloc-fill is-muted" style="width:24%"></i></span><span class="lg-tabular">5h</span></div>
              </div>
              <div class="lg-card-sub" style="margin-top:auto;">Deep work share: <strong>67.5%</strong></div>
            </div>
          </div>
        </div>

        <div class="sc-history-capsule">
          <span class="lg-mc-label">2026 Delivery Pulse</span>
          <div class="sc-quarter-dots">
            ${['Q1', 'Q2', 'Q3', 'Q4'].map((q, qi) => `
              <div class="sc-q-group">
                <div class="sc-q-dots">
                  <span class="sc-q-dot ${qi < 3 ? 'is-dark' : 'is-hit'}"></span>
                  <span class="sc-q-dot ${qi % 2 === 0 ? 'is-hit' : 'is-dark'}"></span>
                  <span class="sc-q-dot ${qi === 3 ? 'is-hit' : ''}"></span>
                </div>
                <span class="lg-card-sub" style="margin:0;font-size:10px;">${q}</span>
              </div>
            `).join('')}
          </div>
          <span class="lg-status-pill" data-tone="accent">14 shipped</span>
        </div>
      </div>

      <section class="lg-card-tray" aria-label="Checklist stream">
        <div class="sc-between">
          <div class="sc-row-flex">
            <h2 class="lg-card-title">Action Stream</h2>
            <span class="lg-status-pill">${state.tasks.filter((t) => !t.done).length} open</span>
          </div>
          <div class="lg-pills-row">
            ${['all', 'open', 'done'].map((k) => `
              <button type="button" class="lg-pill-btn ${state.taskFilter === k ? 'is-active' : ''}" data-task-filter="${k}">${k[0].toUpperCase() + k.slice(1)}</button>
            `).join('')}
          </div>
        </div>

        <div class="sc-inner-glass" style="flex:1;">
          <div class="lg-clist" role="list">
            ${filteredTasks.map((t) => `
              <div class="lg-clist-row" role="listitem">
                <button type="button" class="sc-check-btn ${t.done ? 'is-done' : ''}" data-toggle-task="${t.id}" aria-label="Toggle ${esc(t.title)}">
                  ${t.done ? '✓' : ''}
                </button>
                <div class="lg-clist-main">
                  <span class="lg-clist-title ${t.done ? 'sc-task-done' : ''}">${esc(t.title)}</span>
                  <span class="lg-clist-meta">${esc(t.meta)}</span>
                </div>
                <span class="lg-clist-dot is-${t.tone}"></span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="lg-card-tray" aria-label="Calendar card">
        <div class="sc-between">
          <h2 class="lg-card-title">Nov 2026</h2>
          <span class="lg-status-pill" data-tone="accent">Day ${state.selectedDay}</span>
        </div>
        <div class="sc-inner-glass">
          <div class="lg-cal-weekdays"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div>
          <div class="lg-cal-grid">
            ${days.map((d) => `
              <button type="button" class="lg-cal-day ${d === 28 ? 'is-today' : ''} ${d === state.selectedDay ? 'is-selected' : ''}" data-cal-day="${d}">${d}</button>
            `).join('')}
          </div>
        </div>
        <div class="sc-inner-glass" style="flex:1;">
          <div class="lg-clist">
            ${agenda.map((ev) => `
              <div class="lg-clist-row">
                <i class="lg-clist-dot is-${ev.tag}"></i>
                <div class="lg-clist-main">
                  <span class="lg-clist-title">${ev.title}</span>
                  <span class="lg-clist-meta lg-tabular">${ev.time} · Nov ${state.selectedDay}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderPolarSvg() {
  const cx = 155;
  const cy = 155;
  const sectorAngle = (Math.PI * 2) / POLAR_SECTORS.length;
  const sectorsMarkup = POLAR_SECTORS.map((sec, sIdx) => {
    const startA = sIdx * sectorAngle - Math.PI / 2;
    const midA = startA + sectorAngle / 2;
    const isDimmed = state.polarSector && state.polarSector !== sec.id;
    const dots = [];
    const tiers = [
      { count: sec.p0, fill: 'var(--lg-accent)' },
      { count: sec.l2, fill: 'var(--lg-cat-people)' },
      { count: sec.l1, fill: 'var(--lg-ramp-2)' },
      { count: sec.l0, fill: 'var(--lg-ramp-1)' },
    ];
    let ringIdx = 0;
    for (const tier of tiers) {
      for (let k = 0; k < tier.count; k += 1) {
        const ring = Math.floor(ringIdx / 4);
        const col = ringIdx % 4;
        const radius = 64 + ring * 8.5;
        const angle = startA + 0.14 + (col / 3.4) * (sectorAngle - 0.28);
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.7" fill="${tier.fill}"/>`);
        ringIdx += 1;
      }
    }
    const lx = cx + Math.cos(midA) * 144;
    const ly = cy + Math.sin(midA) * 144;
    return `
      <g class="sc-polar-sector ${isDimmed ? 'is-dimmed' : ''}" data-sector="${sec.id}">
        ${dots.join('')}
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="10" font-weight="650" fill="var(--lg-text-secondary)">${sec.label.split(' ')[0]}</text>
      </g>
    `;
  }).join('');

  const active = POLAR_SECTORS.find((s) => s.id === state.polarSector);
  return `
    <div class="sc-polar-stage">
      <svg class="sc-polar-svg" viewBox="0 0 310 310" role="img" aria-label="360 degree adoption dot matrix">
        <circle cx="155" cy="155" r="54" fill="none" stroke="var(--lg-border-default)" stroke-width="1"/>
        <circle cx="155" cy="155" r="126" fill="none" stroke="var(--lg-border-hairline)" stroke-width="1" stroke-dasharray="3 4"/>
        ${sectorsMarkup}
      </svg>
      <div class="sc-polar-center">
        <span class="lg-card-sub" style="margin:0;">${active ? active.label : 'All 6 Workspaces'}</span>
        <strong class="lg-mc-val">${active ? active.pct : 79}<span class="lg-mc-unit">%</span></strong>
        <span class="lg-status-pill" data-tone="accent">${active ? `${active.total} workflows` : '174 active'}</span>
      </div>
    </div>
  `;
}

function renderMetricHtml(label, val, unit, sub, forcedState) {
  const st = forcedState;
  const map = {
    empty: { badge: 'No records', tone: 'default', msg: 'No observations match the active filter.' },
    not_connected: { badge: 'Not connected', tone: 'info', msg: 'Connect telemetry source to display verified data.' },
    insufficient: { badge: 'Insufficient sample', tone: 'warning', msg: 'n < 10 — chart omitted to prevent misleading ratios.' },
    error: { badge: 'Load failed', tone: 'danger', msg: 'Panel fetch timed out. Sibling cards remain healthy.' },
    forbidden: { badge: 'Restricted', tone: 'default', msg: 'Your role cannot view compensation or cost totals.' },
  };
  if (st === 'loading') {
    return `<article class="lg-mc-card"><div class="lg-mc-head"><span class="lg-mc-label">${label}</span></div><div class="lg-mc-val-row"><div class="lg-mc-skeleton"></div></div><div class="lg-mc-sub">Fetching verified observation…</div></article>`;
  }
  if (st === 'ready' || st === 'stale') {
    return `
      <article class="lg-mc-card">
        <div class="lg-mc-head">
          <span class="lg-mc-label">${label}</span>
          ${st === 'stale' ? '<span class="lg-status-pill" data-tone="warning"><span class="lg-status-dot"></span>Stale · 6h ago</span>' : '<span class="lg-status-pill" data-tone="success">+4.8pp</span>'}
        </div>
        <div class="lg-mc-val-row">
          <strong class="lg-mc-val">${val}</strong>
          <span class="lg-mc-unit">${unit}</span>
        </div>
        <div class="lg-mc-sub">${sub}</div>
      </article>
    `;
  }
  const meta = map[st];
  return `
    <article class="lg-mc-card">
      <div class="lg-mc-head">
        <span class="lg-mc-label">${label}</span>
        <span class="lg-status-pill" data-tone="${meta.tone}"><span class="lg-status-dot"></span>${meta.badge}</span>
      </div>
      <div class="lg-mc-val-row"><strong class="lg-mc-val is-muted">${meta.badge}</strong></div>
      <div class="lg-mc-sub">${meta.msg}</div>
    </article>
  `;
}

function renderOverview() {
  const states = ['ready', 'loading', 'empty', 'not_connected', 'insufficient', 'stale', 'error', 'forbidden'];
  const stageWidths = ['0%', '50%', '100%'];
  const gallery = [
    { name: 'Atlas Billing', status: 'Live · v2.4', tone: 'success', metrics: [['91%', 'Adoption'], ['34', 'Workflows'], ['1.4d', 'Cycle']], chips: ['Auto-Reconcile', 'Audit Ledger', 'SLA Guard'], team: ['ML', 'DP', 'ST'] },
    { name: 'Pulse Support', status: 'Rollout · Day 18', tone: 'accent', metrics: [['78%', 'Adoption'], ['28', 'Workflows'], ['2.1d', 'Cycle']], chips: ['Triage Copilot', 'Macro QA', 'CSAT Trace'], team: ['ER', 'LM'] },
    { name: 'Meridian Data', status: 'Live · v1.9', tone: 'info', metrics: [['86%', 'Adoption'], ['32', 'Workflows'], ['0.8d', 'Cycle']], chips: ['Schema Diff', 'Lineage Map', 'Zero-Mock Gate'], team: ['PN', 'HB', 'NA'] },
  ];

  return `
    <div class="sc-section-head">
      <div>
        <h1>Executive Overview &amp; 8-State Honest Data Contract</h1>
        <p>Test every honest degradation state live—never show fake zeros, synthetic waves, or hollow KPI cards.</p>
      </div>
      <div class="lg-pills-row" role="group" aria-label="Simulate metric data state">
        ${states.map((s) => `
          <button type="button" class="lg-pill-btn ${state.metricState === s ? 'is-active' : ''}" data-metric-state="${s}">${s}</button>
        `).join('')}
      </div>
    </div>

    <div class="sc-kpi-grid">
      ${renderMetricHtml('Verified Adoption Rate', '79.4', '%', '138 / 174 workflows verified this cycle', state.metricState)}
      ${renderMetricHtml('On-Time Delivery', '92.1', '%', '35 / 38 milestones met SLA window', state.metricState)}
      ${renderMetricHtml('Median Review Latency', '4.2', 'hrs', 'Down from 11.5h baseline · P50', state.metricState)}
      ${renderMetricHtml('Zero-Mock Gate Pass', '100', '%', '24 / 24 release gates passed cleanly', state.metricState)}
    </div>

    <div class="sc-split-2">
      <section class="lg-card">
        <div class="lg-card-head">
          <div>
            <h2 class="lg-card-title">360° Polar Matrix Ring</h2>
            <p class="lg-card-sub">Click any radial sector to spotlight its distribution and dim peers.</p>
          </div>
          ${state.polarSector ? '<button type="button" class="lg-btn lg-btn-secondary lg-btn-sm" data-sector-reset>Reset all</button>' : '<span class="lg-status-pill" data-tone="accent">Interactive SVG</span>'}
        </div>
        ${renderPolarSvg()}
      </section>

      <section class="lg-card">
        <div class="lg-card-head">
          <div>
            <h2 class="lg-card-title">3-Station Dynamic Milestone Rail</h2>
            <p class="lg-card-sub">Click a stage pill to preview progressive completion and accent halo.</p>
          </div>
          <div class="lg-seg-bar">
            ${['0: Setup', '1: Pilot', '2: Live'].map((lbl, idx) => `
              <button type="button" class="lg-seg-btn ${state.milestoneStage === idx ? 'is-active' : ''}" data-stage-idx="${idx}">${lbl}</button>
            `).join('')}
          </div>
        </div>

        <div class="lg-rail-wrap" style="margin: 18px 0 10px;">
          <div class="lg-rail-track"><span class="lg-rail-fill" style="width:${stageWidths[state.milestoneStage]}"></span></div>
          <div class="lg-rail-stops">
            ${[
              { pos: 'is-first', title: 'Foundation', sub: 'Tokens & Guard' },
              { pos: 'is-mid', title: 'Active Rollout', sub: '6 Primitives Live' },
              { pos: 'is-last', title: 'Production Scale', sub: 'Frozen Snapshots' },
            ].map((st, idx) => {
              const done = idx < state.milestoneStage || (state.milestoneStage === 2 && idx === 2);
              const curr = idx === state.milestoneStage && state.milestoneStage < 2;
              return `
                <div class="lg-rail-stop ${st.pos} ${done ? 'is-done' : ''} ${curr ? 'is-current' : ''}">
                  <span class="lg-rail-node">${done ? '✓' : ''}</span>
                  <span class="lg-rail-label">${st.title}</span>
                  <span class="lg-card-sub" style="margin:0;">${st.sub}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="lg-clist" style="margin-top:auto;">
          <div class="lg-clist-row"><i class="lg-clist-dot is-accent"></i><div class="lg-clist-main"><span class="lg-clist-title">Three-Layer Reading Path</span><span class="lg-clist-meta">10s Headline → Hover Breakdown → Click Drilldown</span></div><span class="lg-status-pill" data-tone="success">Enforced</span></div>
          <div class="lg-clist-row"><i class="lg-clist-dot is-success"></i><div class="lg-clist-main"><span class="lg-clist-title">No Synthetic Sparklines</span><span class="lg-clist-meta">Single snapshots never fabricate fake historical curves</span></div><span class="lg-status-pill" data-tone="success">Verified</span></div>
        </div>
      </section>
    </div>

    <div class="lg-gallery-grid">
      ${gallery.map((g) => `
        <article class="lg-gallery-card">
          <div class="lg-gallery-cover">
            <div class="sc-cover-art">
              <svg width="86" height="54" viewBox="0 0 86 54" fill="none" aria-hidden="true">
                <rect x="4" y="6" width="78" height="42" rx="10" stroke="var(--lg-accent-strong)" stroke-width="1.4" opacity="0.35"/>
                <circle cx="24" cy="27" r="10" fill="var(--lg-accent)" opacity="0.35"/>
                <rect x="42" y="18" width="28" height="6" rx="3" fill="var(--lg-accent-strong)" opacity="0.45"/>
                <rect x="42" y="29" width="20" height="5" rx="2.5" fill="var(--lg-accent-strong)" opacity="0.25"/>
              </svg>
            </div>
            <span class="lg-status-pill" data-tone="${g.tone}" style="position:absolute;top:10px;right:10px;"><span class="lg-status-dot"></span>${g.status}</span>
          </div>
          <div class="lg-gallery-body">
            <h3 class="lg-card-title">${g.name}</h3>
            <div class="lg-gallery-metrics">
              ${g.metrics.map(([v, k]) => `<div class="lg-gallery-metric-cell"><strong>${v}</strong><span>${k}</span></div>`).join('')}
            </div>
            <div class="lg-gallery-chips">
              ${g.chips.map((c) => `<span class="lg-status-pill">${c}</span>`).join('')}
            </div>
            <div class="lg-gallery-footer">
              <div class="sc-row-flex">${g.team.map((m) => `<span class="lg-status-pill">${m}</span>`).join('')}</div>
              <button type="button" class="lg-btn lg-btn-primary lg-btn-sm" data-action="open-modal">Enter →</button>
            </div>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderPrimitives() {
  const q = state.tableQuery.trim().toLowerCase();
  const rows = TABLE_ROWS.filter((r) => {
    const matchDomain = state.tableFilter === 'all' || r.domain === state.tableFilter;
    const matchQuery = !q || r.title.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
    return matchDomain && matchQuery;
  });

  return `
    <div class="sc-section-head">
      <div>
        <h1>6 Mandatory Shared Primitives Lab</h1>
        <p>Zero native &lt;select&gt; or &lt;input type=&quot;date&quot;&gt; anywhere. All popovers mount in 14px frosted Portals with auto-flip &amp; keyboard Esc.</p>
      </div>
      <button type="button" class="lg-btn lg-btn-primary" data-action="open-modal">+ Test Centered ModalShell</button>
    </div>

    <section class="lg-card">
      <div class="lg-card-head">
        <div>
          <h2 class="lg-card-title">Portal Controls — PopoverSelect, CreatableSelect, DatePickerPopover &amp; PrioritySignal</h2>
          <p class="lg-card-sub">Owner dropdown has 10 items so top search activates automatically (&gt;8 rule). Try typing a new tag in Category.</p>
        </div>
      </div>

      <div class="lg-modal-grid-2">
        <div class="lg-field">
          <label class="lg-field-label">PopoverSelect (&gt;8 items auto-search)</label>
          <button type="button" class="lg-trigger" id="trigger-owner" data-open-pop="owner">
            <span class="lg-trigger-left"><span class="lg-trigger-text">${esc(state.selectedOwner)}</span></span>
            <span class="lg-chevron">▾</span>
          </button>
        </div>

        <div class="lg-field">
          <label class="lg-field-label">CreatableSelect (type new value + Enter)</label>
          <button type="button" class="lg-trigger" id="trigger-category" data-open-pop="category">
            <span class="lg-trigger-left"><span class="lg-trigger-text">${esc(state.selectedCategory)}</span></span>
            <span class="lg-chevron">▾</span>
          </button>
        </div>

        <div class="lg-field">
          <label class="lg-field-label">DatePickerPopover (1:1 Circular Day Grid)</label>
          <button type="button" class="lg-trigger" id="trigger-date" data-open-pop="date">
            <span class="lg-trigger-left"><span class="lg-trigger-text lg-tabular">${esc(state.selectedDate || 'Pick a date')}</span></span>
            <span class="lg-chevron">📅</span>
          </button>
        </div>

        <div class="lg-field">
          <label class="lg-field-label">PrioritySignal (Stepped Signal Bars)</label>
          <div class="lg-pills-row">
            ${['p0', 'p1', 'p2', 'p3'].map((p) => `
              <button type="button" class="lg-pill-btn ${state.selectedPriority === p ? 'is-active' : ''}" data-set-prio="${p}">${p.toUpperCase()}</button>
            `).join('')}
            <span style="margin-left:8px;">${prioritySvg(state.selectedPriority)}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="lg-dt-card" aria-label="Sample DataTable">
      <div class="lg-dt-toolbar">
        <div class="lg-pills-row">
          ${['all', 'Design System', 'Workflow Engine', 'Analytics Core', 'Agent Guardrail'].map((d) => `
            <button type="button" class="lg-pill-btn ${state.tableFilter === d ? 'is-active' : ''}" data-dt-filter="${d}">${d === 'all' ? 'All Domains' : d}</button>
          `).join('')}
        </div>
        <input type="search" class="lg-ctrl-input is-compact" style="width:220px;" id="dt-search" placeholder="Filter records…" value="${esc(state.tableQuery)}" />
      </div>
      <div class="lg-dt-scroll">
        <table class="lg-dt-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Deliverable</th>
              <th>Domain</th>
              <th>Priority</th>
              <th>Status</th>
              <th class="is-right">Effort</th>
              <th class="is-right">Updated</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length === 0 ? '<tr><td colspan="7" class="lg-dt-empty">No records match the active filter</td></tr>' : rows.map((r) => `
              <tr class="is-clickable" data-action="open-modal">
                <td class="lg-mono">${r.id}</td>
                <td><strong>${esc(r.title)}</strong></td>
                <td>${esc(r.domain)}</td>
                <td>${prioritySvg(r.priority)}</td>
                <td><span class="lg-status-pill" data-tone="${r.tone}"><span class="lg-status-dot"></span>${r.status}</span></td>
                <td class="is-right is-numeric">${r.hours}</td>
                <td class="is-right is-numeric">${r.updated}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderPlanning() {
  const buckets = state.rebalanced
    ? [
        { label: 'W45', pct: 64 }, { label: 'W46', pct: 76 }, { label: 'W47', pct: 84 },
        { label: 'W48', pct: 79 }, { label: 'W49', pct: 74 }, { label: 'W50', pct: 68 },
      ]
    : [
        { label: 'W45', pct: 58 }, { label: 'W46', pct: 86 }, { label: 'W47', pct: 114 },
        { label: 'W48', pct: 92 }, { label: 'W49', pct: 62 }, { label: 'W50', pct: 48 },
      ];

  const steps = WORKFLOW_STEPS.filter((s) =>
    (state.axisModule === 'all' || s.module === state.axisModule) &&
    (state.axisRegion === 'global' || s.region === state.axisRegion || s.region === 'global')
  );

  return `
    <div class="sc-section-head">
      <div>
        <h1>Planning, Capacity Control &amp; Dual-Axis Workflow</h1>
        <p>58px sticky capacity load strip, 21px borderless pastel Gantt bars, orthogonal filters &amp; left-striped execution steps.</p>
      </div>
      <button type="button" class="lg-btn lg-btn-accent" data-action="toggle-rebalance">
        ${state.rebalanced ? '↺ Restore Peak Overload (114%)' : '✦ Simulate Deterministic Load Rebalance'}
      </button>
    </div>

    <section class="lg-capacity-strip" aria-label="Weekly capacity monitor">
      <div>
        <div class="lg-card-title">Weekly Load Monitor</div>
        <div class="lg-card-sub">Quiet &lt;80% · Theme Accent 80–100% · Red Alert &gt;100%</div>
      </div>
      <div class="lg-capacity-bars">
        ${buckets.map((b) => {
          const cls = b.pct > 100 ? 'is-over' : b.pct >= 80 ? 'is-high' : '';
          return `
            <div class="lg-capacity-cell ${cls}">
              <div class="lg-capacity-track"><span class="lg-capacity-fill" style="height:${Math.min(100, b.pct)}%"></span></div>
              <span class="lg-capacity-label">${b.label}${b.pct >= 80 ? ` · ${b.pct}%` : ''}</span>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="lg-card">
      <div class="lg-card-head">
        <div>
          <h2 class="lg-card-title">Sleek 21px Borderless Gantt Schedule</h2>
          <p class="lg-card-sub">Zero hard 1px borders on timeline pills; stepped signal priority anchored on the left.</p>
        </div>
      </div>
      <div class="sc-gantt-wrap">
        <div class="sc-gantt-row">
          <div>${prioritySvg('p0')} <div class="lg-card-sub">Token Compiler &amp; WCAG Gate</div></div>
          <div class="sc-gantt-lane"><span class="sc-gantt-bar is-charcoal" style="left:4%;width:34%;">W45–W46 · Shipped</span></div>
        </div>
        <div class="sc-gantt-row">
          <div>${prioritySvg('p1')} <div class="lg-card-sub">6 Mandatory Shared Primitives</div></div>
          <div class="sc-gantt-lane"><span class="sc-gantt-bar" style="left:${state.rebalanced ? 24 : 18}%;width:38%;">W46–W48 · Active Sprint</span></div>
        </div>
        <div class="sc-gantt-row">
          <div>${prioritySvg('p1')} <div class="lg-card-sub">5-Gate CI Anti-Regression Guard</div></div>
          <div class="sc-gantt-lane"><span class="sc-gantt-bar is-info" style="left:${state.rebalanced ? 48 : 34}%;width:32%;">W47–W49 · Verification</span></div>
        </div>
        <div class="sc-gantt-row">
          <div>${prioritySvg('p2')} <div class="lg-card-sub">GitHub Pages Interactive Showcase</div></div>
          <div class="sc-gantt-lane"><span class="sc-gantt-bar is-success" style="left:66%;width:30%;">W49–W50 · Release</span></div>
        </div>
      </div>
    </section>

    <section class="lg-card">
      <div class="lg-card-head">
        <div>
          <h2 class="lg-card-title">Orthogonal Dual-Axis Filter &amp; Execution-Mode Accordion</h2>
          <p class="lg-card-sub">Row 1 (charcoal) scopes module axis; Row 2 (theme accent) scopes variant axis.</p>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div class="sc-row-flex">
          <span class="lg-card-sub" style="width:76px;margin:0;font-weight:700;">Module</span>
          ${['all', 'intake', 'verify'].map((m) => `
            <button type="button" class="lg-pill-btn ${state.axisModule === m ? 'is-active' : ''}" data-axis-mod="${m}">${m.toUpperCase()}</button>
          `).join('')}
        </div>
        <div class="sc-row-flex">
          <span class="lg-card-sub" style="width:76px;margin:0;font-weight:700;">Variant</span>
          ${['global', 'apac', 'eu'].map((rg) => `
            <button type="button" class="lg-pill-btn is-accent ${state.axisRegion === rg ? 'is-active' : ''}" data-axis-reg="${rg}">${rg.toUpperCase()}</button>
          `).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
        ${steps.map((s) => {
          const open = state.expandedStep === s.id;
          return `
            <div class="sc-step-row">
              <span class="sc-step-stripe" data-exec="${s.exec}"></span>
              <button type="button" class="sc-step-head" data-step-toggle="${s.id}">
                <strong style="flex:1;font-size:13px;">${esc(s.title)}</strong>
                <span class="lg-status-pill" data-tone="${s.exec === 'ai' ? 'accent' : s.exec === 'tool' ? 'info' : 'default'}">${s.exec.toUpperCase()}</span>
                <span class="lg-card-sub lg-tabular" style="margin:0;">${s.mins}</span>
                <span>${open ? '▴' : '▾'}</span>
              </button>
              ${open ? `<div class="sc-step-body">${esc(s.detail)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

function renderTokensAndGuard() {
  const gates = [
    { id: 'Gate 1', name: 'Frozen Module File Lock', status: 'Active', desc: 'Blocks unauthorized Agent edits to frozen UI files unless listed in unfreeze[].' },
    { id: 'Gate 2', name: 'Broad CSS Selector Pollution Ban', status: 'Clean', desc: 'Hard-blocks bare `svg {}` and unguarded `button {}` rules in global CSS.' },
    { id: 'Gate 3', name: '!important Ratchet Ceiling', status: '0 / 0', desc: 'Enforces monotonically non-increasing !important ceiling across stylesheets.' },
    { id: 'Gate 4', name: 'Native &lt;select&gt; &amp; Date Input Ban', status: '0 hits', desc: 'Static scan guarantees every form uses frosted Portal controls.' },
    { id: 'Gate 5', name: 'Multi-Theme WCAG 2.1 Contrast Audit', status: '138/138', desc: 'Verifies 23 foreground/background pairs across all 6 color themes.' },
  ];

  return `
    <div class="sc-section-head">
      <div>
        <h1>6 Curated Accent Themes &amp; 5-Gate UI Guard</h1>
        <p>Click any theme card below to switch the entire design system live via <code>data-accent</code>.</p>
      </div>
    </div>

    <div class="sc-themes-grid">
      ${THEMES.map((t) => `
        <button type="button" class="lg-card sc-theme-card ${state.accent === t.id ? 'is-selected' : ''}" data-pick-theme="${t.id}">
          <div class="sc-between" style="width:100%;">
            <div>
              <div class="lg-card-title">${t.label} · ${t.zh}</div>
              <div class="lg-card-sub lg-mono">data-accent="${t.id}"</div>
            </div>
            ${state.accent === t.id ? '<span class="lg-status-pill" data-tone="accent">Active</span>' : ''}
          </div>
          <div class="sc-swatch-strip">
            <span style="background:${t.accent}"></span>
            <span style="background:${t.strong}"></span>
            <span style="background:${t.soft}"></span>
            <span style="background:#181c22"></span>
          </div>
          <p class="lg-card-sub" style="margin:0;line-height:1.5;">${t.desc}</p>
        </button>
      `).join('')}
    </div>

    <div class="sc-split-2">
      <section class="lg-card">
        <h2 class="lg-card-title">Install as Coding Agent Skill or UI Kit</h2>
        <pre class="sc-code-block"># 1. Copy portable Skill into Antigravity / Claude Code / Codex / Cursor
cp -r skills/lens-ui .agents/skills/

# 2. Switch accent theme with one attribute
&lt;html data-accent="${state.accent}"&gt;

# 3. Run the 5-gate anti-regression guard in CI
npx ui-guard --root . --css dist/lens-ui.css --src src --tokens tokens/tokens.json</pre>
      </section>

      <section class="lg-card">
        <div class="sc-between">
          <h2 class="lg-card-title">5-Gate Anti-Regression Status</h2>
          <span class="lg-status-pill" data-tone="success"><span class="lg-status-dot"></span>All 5 Passing</span>
        </div>
        <div class="lg-clist">
          ${gates.map((g) => `
            <div class="lg-clist-row">
              <i class="lg-clist-dot is-success"></i>
              <div class="lg-clist-main">
                <span class="lg-clist-title">${g.id} · ${g.name}</span>
                <span class="lg-clist-meta">${g.desc}</span>
              </div>
              <span class="lg-status-pill" data-tone="success">${g.status}</span>
            </div>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}

function renderPortals() {
  const root = $('#portal-root');
  let html = '';

  if (state.modalOpen) {
    html += `
      <div class="lg-modal-backdrop" id="modal-backdrop">
        <div class="lg-modal-shell" role="dialog" aria-modal="true" aria-label="Create Deliverable">
          <header class="lg-modal-head">
            <div>
              <div class="lg-modal-title-row">
                <h2 class="lg-modal-title">New Deliverable</h2>
                <span class="lg-status-pill" data-tone="accent">Centered 22px ModalShell</span>
              </div>
              <p class="lg-modal-desc">Only fields needed at intake are shown; downstream delivery metrics stay deferred.</p>
            </div>
            <button type="button" class="lg-circle-btn is-sm" data-close-modal aria-label="Close">✕</button>
          </header>
          <div class="lg-modal-body">
            <div class="lg-field">
              <label class="lg-field-label">Deliverable Title</label>
              <input class="lg-ctrl-input" type="text" value="Adopt Lens UI 6-Theme Token Engine" />
            </div>
            <div class="lg-modal-grid-2">
              <div class="lg-field">
                <label class="lg-field-label">Owner (Portal Select)</label>
                <button type="button" class="lg-trigger" id="modal-trigger-owner" data-open-pop="owner">
                  <span class="lg-trigger-left"><span class="lg-trigger-text">${esc(state.selectedOwner)}</span></span>
                  <span class="lg-chevron">▾</span>
                </button>
              </div>
              <div class="lg-field">
                <label class="lg-field-label">Target Date (Circular Calendar)</label>
                <button type="button" class="lg-trigger" id="modal-trigger-date" data-open-pop="date">
                  <span class="lg-trigger-left"><span class="lg-trigger-text lg-tabular">${esc(state.selectedDate)}</span></span>
                  <span class="lg-chevron">📅</span>
                </button>
              </div>
            </div>
          </div>
          <footer class="lg-modal-foot">
            <button type="button" class="lg-btn lg-btn-secondary" data-close-modal>Cancel</button>
            <button type="button" class="lg-btn lg-btn-primary" data-close-modal>Save Deliverable</button>
          </footer>
        </div>
      </div>
    `;
  }

  if (state.openPopover) {
    const { type, x, y, w, query = '' } = state.openPopover;
    if (type === 'owner') {
      const list = OWNERS.filter((o) => o.toLowerCase().includes(query.toLowerCase()));
      html += `
        <div class="lg-popover" id="active-popover" style="--lg-pop-x:${x}px;--lg-pop-y:${y}px;--lg-pop-w:${w}px;">
          <div class="lg-pop-search-wrap">
            <input type="search" class="lg-pop-search-input" id="pop-search" placeholder="Search 10 owners…" value="${esc(query)}" />
          </div>
          <div class="lg-pop-list">
            ${list.map((o) => `
              <button type="button" class="lg-pop-option ${state.selectedOwner === o ? 'is-selected' : ''}" data-pick-owner="${esc(o)}">
                <span>${esc(o)}</span>${state.selectedOwner === o ? '<span>✓</span>' : ''}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else if (type === 'category') {
      const q = query.trim();
      const list = state.creatableOptions.filter((o) => o.toLowerCase().includes(q.toLowerCase()));
      const exact = q && state.creatableOptions.some((o) => o.toLowerCase() === q.toLowerCase());
      html += `
        <div class="lg-popover" id="active-popover" style="--lg-pop-x:${x}px;--lg-pop-y:${y}px;--lg-pop-w:${w}px;">
          <div class="lg-pop-search-wrap">
            <input type="text" class="lg-pop-search-input" id="pop-search" placeholder="Filter or type new category…" value="${esc(query)}" />
          </div>
          <div class="lg-pop-list">
            ${list.map((o) => `
              <button type="button" class="lg-pop-option ${state.selectedCategory === o ? 'is-selected' : ''}" data-pick-cat="${esc(o)}">
                <span>${esc(o)}</span>${state.selectedCategory === o ? '<span>✓</span>' : ''}
              </button>
            `).join('')}
            ${q && !exact ? `<button type="button" class="lg-pop-create" data-create-cat="${esc(q)}">+ Create “${esc(q)}”</button>` : ''}
          </div>
        </div>
      `;
    } else if (type === 'date') {
      const days = Array.from({ length: 30 }, (_, i) => i + 1);
      html += `
        <div class="lg-popover lg-cal-popover" id="active-popover" style="--lg-pop-x:${x}px;--lg-pop-y:${y}px;">
          <div class="lg-cal-head"><span class="lg-cal-title">Nov 2026</span><span class="lg-status-pill" data-tone="accent">1:1 Grid</span></div>
          <div class="lg-cal-weekdays"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div>
          <div class="lg-cal-grid">
            ${days.map((d) => {
              const iso = `2026-11-${String(d).padStart(2, '0')}`;
              return `<button type="button" class="lg-cal-day ${d === 28 ? 'is-today' : ''} ${state.selectedDate === iso ? 'is-selected' : ''}" data-pick-date="${iso}">${d}</button>`;
            }).join('')}
          </div>
          <div class="lg-cal-foot">
            <button type="button" class="lg-btn lg-btn-ghost lg-btn-sm" data-pick-date="2026-11-28">Today</button>
            <button type="button" class="lg-btn lg-btn-ghost lg-btn-sm" data-pick-date="">Clear</button>
          </div>
        </div>
      `;
    }
  }

  root.innerHTML = html;

  // Bind portal events
  const backdrop = $('#modal-backdrop', root);
  if (backdrop) {
    backdrop.addEventListener('mousedown', (e) => {
      if (e.target === backdrop) {
        state.modalOpen = false;
        state.openPopover = null;
        renderPortals();
      }
    });
  }
  $$('[data-close-modal]', root).forEach((btn) => btn.addEventListener('click', () => {
    state.modalOpen = false;
    state.openPopover = null;
    renderPortals();
  }));
  $$('[data-open-pop]', root).forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openPopoverFor(btn.dataset.openPop, btn);
  }));
  const searchInput = $('#pop-search', root);
  if (searchInput) {
    searchInput.focus();
    searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
    searchInput.addEventListener('input', () => {
      if (state.openPopover) {
        state.openPopover.query = searchInput.value;
        renderPortals();
      }
    });
  }
  $$('[data-pick-owner]', root).forEach((btn) => btn.addEventListener('click', () => {
    state.selectedOwner = btn.dataset.pickOwner;
    state.openPopover = null;
    renderStage();
    renderPortals();
  }));
  $$('[data-pick-cat]', root).forEach((btn) => btn.addEventListener('click', () => {
    state.selectedCategory = btn.dataset.pickCat;
    state.openPopover = null;
    renderStage();
    renderPortals();
  }));
  $$('[data-create-cat]', root).forEach((btn) => btn.addEventListener('click', () => {
    const val = btn.dataset.createCat;
    state.creatableOptions.push(val);
    state.selectedCategory = val;
    state.openPopover = null;
    renderStage();
    renderPortals();
  }));
  $$('[data-pick-date]', root).forEach((btn) => btn.addEventListener('click', () => {
    state.selectedDate = btn.dataset.pickDate;
    state.openPopover = null;
    renderStage();
    renderPortals();
  }));
}

function openPopoverFor(type, triggerEl) {
  const rect = triggerEl.getBoundingClientRect();
  const popH = type === 'date' ? 305 : 230;
  const openAbove = window.innerHeight - rect.bottom - 12 < popH && rect.top > popH;
  const y = Math.round(openAbove ? Math.max(8, rect.top - popH - 6) : Math.min(window.innerHeight - popH - 8, rect.bottom + 6));
  const w = Math.round(Math.max(rect.width, 200));
  const x = Math.round(Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - w - 12)));
  state.openPopover = { type, x, y, w, query: '' };
  renderPortals();
}

function renderStage() {
  const stage = $('#stage');
  const views = {
    home: renderHome,
    overview: renderOverview,
    primitives: renderPrimitives,
    planning: renderPlanning,
    tokens: renderTokensAndGuard,
  };
  stage.innerHTML = (views[state.tab] || renderHome)();

  // Wire interactive events inside stage
  const slider = $('#workload-slider', stage);
  if (slider) {
    slider.addEventListener('input', () => {
      state.workloadPct = Number(slider.value);
      renderStage();
    });
  }
  $$('[data-task-filter]', stage).forEach((b) => b.addEventListener('click', () => {
    state.taskFilter = b.dataset.taskFilter;
    renderStage();
  }));
  $$('[data-toggle-task]', stage).forEach((b) => b.addEventListener('click', () => {
    const item = state.tasks.find((t) => t.id === b.dataset.toggleTask);
    if (item) item.done = !item.done;
    renderStage();
  }));
  $$('[data-cal-day]', stage).forEach((b) => b.addEventListener('click', () => {
    state.selectedDay = Number(b.dataset.calDay);
    renderStage();
  }));
  $$('[data-metric-state]', stage).forEach((b) => b.addEventListener('click', () => {
    state.metricState = b.dataset.metricState;
    renderStage();
  }));
  $$('[data-sector]', stage).forEach((g) => g.addEventListener('click', () => {
    state.polarSector = state.polarSector === g.dataset.sector ? null : g.dataset.sector;
    renderStage();
  }));
  $$('[data-sector-reset]', stage).forEach((b) => b.addEventListener('click', () => {
    state.polarSector = null;
    renderStage();
  }));
  $$('[data-stage-idx]', stage).forEach((b) => b.addEventListener('click', () => {
    state.milestoneStage = Number(b.dataset.stageIdx);
    renderStage();
  }));
  $$('[data-dt-filter]', stage).forEach((b) => b.addEventListener('click', () => {
    state.tableFilter = b.dataset.dtFilter;
    renderStage();
  }));
  const dtSearch = $('#dt-search', stage);
  if (dtSearch) {
    dtSearch.addEventListener('input', () => {
      state.tableQuery = dtSearch.value;
      renderStage();
      const restored = $('#dt-search', stage);
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });
  }
  $$('[data-set-prio]', stage).forEach((b) => b.addEventListener('click', () => {
    state.selectedPriority = b.dataset.setPrio;
    renderStage();
  }));
  $$('[data-open-pop]', stage).forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    openPopoverFor(b.dataset.openPop, b);
  }));
  $$('[data-action="open-modal"]', stage).forEach((b) => b.addEventListener('click', () => {
    state.modalOpen = true;
    renderPortals();
  }));
  $$('[data-action="cycle-theme"]', stage).forEach((b) => b.addEventListener('click', () => {
    const idx = THEMES.findIndex((t) => t.id === state.accent);
    setAccent(THEMES[(idx + 1) % THEMES.length].id);
  }));
  $$('[data-action="toggle-rebalance"]', stage).forEach((b) => b.addEventListener('click', () => {
    state.rebalanced = !state.rebalanced;
    renderStage();
  }));
  $$('[data-axis-mod]', stage).forEach((b) => b.addEventListener('click', () => {
    state.axisModule = b.dataset.axisMod;
    renderStage();
  }));
  $$('[data-axis-reg]', stage).forEach((b) => b.addEventListener('click', () => {
    state.axisRegion = b.dataset.axisReg;
    renderStage();
  }));
  $$('[data-step-toggle]', stage).forEach((b) => b.addEventListener('click', () => {
    state.expandedStep = state.expandedStep === b.dataset.stepToggle ? null : b.dataset.stepToggle;
    renderStage();
  }));
  $$('[data-pick-theme]', stage).forEach((b) => b.addEventListener('click', () => {
    setAccent(b.dataset.pickTheme);
  }));
}

// Navigation wiring
$$('#main-nav .lg-nav-item').forEach((btn) => {
  btn.addEventListener('click', () => {
    $$('#main-nav .lg-nav-item').forEach((x) => x.removeAttribute('aria-current'));
    btn.setAttribute('aria-current', 'page');
    state.tab = btn.dataset.tab;
    state.openPopover = null;
    syncNavLens();
    renderStage();
    renderPortals();
    $('#viewport').scrollTop = 0;
  });
});

document.addEventListener('mousedown', (e) => {
  const pop = $('#active-popover');
  if (pop && !pop.contains(e.target) && !e.target.closest('[data-open-pop]')) {
    state.openPopover = null;
    renderPortals();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.openPopover) {
      state.openPopover = null;
      renderPortals();
    } else if (state.modalOpen) {
      state.modalOpen = false;
      renderPortals();
    }
  }
});

window.addEventListener('resize', syncNavLens);

// Boot
setAccent('citrus-lime');
renderStage();
requestAnimationFrame(syncNavLens);
