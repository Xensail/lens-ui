# Lens UI — Engineering & Visual Rules

Apply these non-negotiable UI rules to every frontend workspace, dashboard, internal tool, and interactive web app using this design system:

1. **Single Token Source**: Treat `tokens/tokens.json` as the sole numeric source of visual tokens. Never hardcode raw hex/rgb brand colors inside component stylesheets or pages; bind to `var(--lg-*)` and switch themes via `data-accent="<theme>"`.
2. **Light-Only 3-Layer Optical Hierarchy**:
   - **Layer 1 (Canvas)**: Soft pearl mist vertical gradient (`--lg-surface-canvas-top` → `--lg-surface-canvas` → `--lg-surface-canvas-bottom`).
   - **Layer 2 (Content Cards)**: High-opacity frosted white (`--lg-surface-panel-glass`, `18–20px` radius, hairline border, crisp top specular highlight).
   - **Layer 3 (Floating Nav & Portals)**: Borderless Liquid Glass navigation capsule (`backdrop-filter: blur(28px) saturate(190%)`, top specular inset shadow, sliding lens) and `14px` pure-white frosted Portals (`z-index: 9500`).
3. **Charcoal Primary CTAs & Restrained Accent**: Primary actions use deep charcoal (`--lg-cta-bg` `#181c22`) with white text. Theme accents (`citrus-lime`, `solar-orange`, `glacier-blue`, `emerald-mint`, `royal-indigo`, `graphite-mono`) are reserved strictly for brand marks, active nav icons, progress indicators, focus rings, and deliberate emphasis—never loud full-bleed button soup.
4. **Zero Native `<select>` or `<input type="date">`**: Always use `<PopoverSelect>` (`>8` items auto-search), `<CreatableSelect>`, and `<DatePickerPopover>` rendered through floating Portals so menus never clip inside modals or cards.
5. **Honest 8-State Data Contract**: Every metric and chart explicitly supports `loading`, `ready`, `empty`, `not_connected`, `insufficient`, `error`, `stale`, and `forbidden`. Never fabricate zero-filled sparklines, fake heartbeat waves, or placeholder KPIs.
6. **Three-Layer Executive Reading Path**: Never drop an isolated big number into an empty white card. Present (1) a 10-second headline with unit and comparison context → (2) hover breakdown → (3) click-through drilldown.
7. **Automated Anti-Regression Gates**: Before finishing UI edits, run `node scripts/ui-guard.mjs` (or `npm run guard`) to verify frozen module locks, zero bare `svg {}` / unguarded `button {}` CSS rules, non-increasing `!important` ceiling, and zero raw `<select>` / `type="date"` tags.
