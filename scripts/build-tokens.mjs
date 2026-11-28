#!/usr/bin/env node
/**
 * Liquid Glass Executive UI — Zero-Dependency Token Compiler & WCAG Contrast Gate
 *
 * Compiles `tokens/tokens.json` + `tokens/liquid-glass.base.css` into:
 *   - `dist/liquid-glass.tokens.css`
 *   - `dist/liquid-glass.css`
 *
 * Also mathematically audits WCAG 2.1 contrast ratios across ALL accent themes
 * and verifies that `tokens/liquid-glass.base.css` uses CSS variables (no rogue
 * brand hex leaks).
 *
 * Usage:
 *   node scripts/build-tokens.mjs          # Build & verify
 *   node scripts/build-tokens.mjs --check  # Verify drift & contrast only (CI)
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const checkOnly = process.argv.includes('--check');

function validateTokenMap(map, scopeLabel) {
  for (const [key, value] of Object.entries(map)) {
    if (!/^[a-z][a-z0-9-]*$/.test(key)) {
      throw new Error(`[${scopeLabel}] Invalid token name "${key}"`);
    }
    if (typeof value !== 'string' || /[;{}]/.test(value)) {
      throw new Error(`[${scopeLabel}] Unsafe token value for "${key}": ${value}`);
    }
  }
}

function relativeLuminance(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) {
    throw new Error(`Expected 6-digit hex for contrast audit, got "${hex}"`);
  }
  const channels = [1, 3, 5]
    .map((idx) => parseInt(hex.slice(idx, idx + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function contrastRatio(hexA, hexB) {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

const CONTRAST_PAIRS = [
  ['text-primary', 'surface-panel', 4.5],
  ['text-secondary', 'surface-panel', 4.5],
  ['text-muted', 'surface-canvas', 4.5],
  ['cta-fg', 'cta-bg', 4.5],
  ['cta-fg', 'cta-bg-hover', 4.5],
  ['accent-strong', 'surface-panel', 4.5],
  ['accent-hover', 'surface-panel', 4.5],
  ['accent-strong', 'accent-soft', 4.5],
  ['accent-on-fill', 'accent', 4.5],
  ['text-primary', 'accent-soft', 4.5],
  ['focus-ring', 'surface-panel', 3.0],
  ['border-control', 'surface-panel', 3.0],
  ['chart-accent', 'surface-panel', 3.0],
  ['chart-data', 'surface-panel', 3.0],
  ['chart-secondary', 'surface-panel', 3.0],
  ['status-success', 'surface-panel', 4.5],
  ['status-success', 'status-success-bg', 4.5],
  ['status-warning', 'surface-panel', 4.5],
  ['status-warning', 'status-warning-bg', 4.5],
  ['status-danger', 'surface-panel', 4.5],
  ['status-danger', 'status-danger-bg', 4.5],
  ['status-info', 'surface-panel', 4.5],
  ['status-info', 'status-info-bg', 4.5],
];

async function main() {
  const spec = JSON.parse(await readFile(path.join(root, 'tokens/tokens.json'), 'utf8'));
  const { foundation, accents, defaultAccent } = spec;

  if (!accents[defaultAccent]) {
    throw new Error(`defaultAccent "${defaultAccent}" does not exist in accents`);
  }

  validateTokenMap(foundation, 'foundation');

  const accentEntries = Object.entries(accents);
  const contrastReport = [];

  for (const [accentId, accentDef] of accentEntries) {
    if (!/^[a-z][a-z0-9-]*$/.test(accentId)) {
      throw new Error(`Invalid accent identifier "${accentId}"`);
    }
    validateTokenMap(accentDef.tokens, `accent:${accentId}`);
    const merged = { ...foundation, ...accentDef.tokens };
    let minObserved = Infinity;
    for (const [fg, bg, minRatio] of CONTRAST_PAIRS) {
      if (!(fg in merged) || !(bg in merged)) {
        throw new Error(`[accent:${accentId}] Missing contrast token pair: ${fg} / ${bg}`);
      }
      const ratio = contrastRatio(merged[fg], merged[bg]);
      if (ratio < minObserved) minObserved = ratio;
      if (ratio < minRatio) {
        throw new Error(
          `[WCAG FAIL] accent="${accentId}" pair ${fg} (${merged[fg]}) on ${bg} (${merged[bg]}): ${ratio.toFixed(2)}:1 < ${minRatio}:1`
        );
      }
    }
    contrastReport.push({ accentId, label: accentDef.label, minObserved: minObserved.toFixed(2) });
  }

  // Generate tokens CSS
  const defaultTokens = { ...foundation, ...accents[defaultAccent].tokens };
  const lines = [
    '/* GENERATED from tokens/tokens.json — DO NOT EDIT BY HAND. Run `npm run tokens:build`. */',
    ':root {',
    '  color-scheme: light;',
    ...Object.entries(defaultTokens).map(([k, v]) => `  --lg-${k}: ${v};`),
    '}',
    '',
  ];

  for (const [accentId, accentDef] of accentEntries) {
    lines.push(`/* Theme: ${accentDef.label} (${accentDef.labelZh}) */`);
    lines.push(`:root[data-accent="${accentId}"], [data-accent="${accentId}"] {`);
    for (const [k, v] of Object.entries(accentDef.tokens)) {
      lines.push(`  --lg-${k}: ${v};`);
    }
    lines.push('}');
    lines.push('');
  }

  lines.push('@media (prefers-reduced-motion: reduce) {');
  lines.push('  :root {');
  lines.push('    --lg-motion-fast: 0ms;');
  lines.push('    --lg-motion-panel: 0ms;');
  lines.push('    --lg-motion-spring: 0ms;');
  lines.push('  }');
  lines.push('}');
  lines.push('');

  const generatedTokensCss = lines.join('\n');

  // Verify base CSS uses only declared --lg-* variables (and zero raw hex/rgb literals)
  const baseCssPath = path.join(root, 'tokens/lens-ui.base.css');
  const baseCss = await readFile(baseCssPath, 'utf8');
  const strippedBase = baseCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const rawColorMatch = strippedBase.match(/(#[0-9a-f]{3,8}\b|\brgba?\s*\(|\bhsla?\s*\(|\boklch\s*\()/i);
  if (rawColorMatch) {
    throw new Error(
      `[Token Discipline FAIL] tokens/lens-ui.base.css must use var(--lg-*) tokens, found raw color literal: "${rawColorMatch[0]}"`
    );
  }
  const knownKeys = new Set([...Object.keys(foundation), ...Object.keys(accents[defaultAccent].tokens)]);
  for (const [, varName] of strippedBase.matchAll(/var\(--lg-([a-z0-9-]+)/g)) {
    if (!knownKeys.has(varName)) {
      throw new Error(`[Token Discipline FAIL] Unknown CSS variable "--lg-${varName}" in tokens/lens-ui.base.css`);
    }
  }

  const combinedCss = `${generatedTokensCss}\n${baseCss}`;
  const tokensOutPath = path.join(root, 'dist/lens-ui.tokens.css');
  const combinedOutPath = path.join(root, 'dist/lens-ui.css');

  if (checkOnly) {
    const existingTokens = await readFile(tokensOutPath, 'utf8');
    const existingCombined = await readFile(combinedOutPath, 'utf8');
    if (existingTokens !== generatedTokensCss || existingCombined !== combinedCss) {
      throw new Error('Token CSS drift detected! Run `npm run tokens:build`.');
    }
  } else {
    await mkdir(path.join(root, 'dist'), { recursive: true });
    await writeFile(tokensOutPath, generatedTokensCss, 'utf8');
    await writeFile(combinedOutPath, combinedCss, 'utf8');
  }

  console.log(
    `[PASS] Liquid Glass tokens ${checkOnly ? 'verified' : 'built'}: ${Object.keys(foundation).length} foundation tokens, ${accentEntries.length} themes, ${CONTRAST_PAIRS.length} WCAG pairs/theme.`
  );
  for (const row of contrastReport) {
    console.log(`  - ${row.accentId} (${row.label}): all pairs pass (min ratio ${row.minObserved}:1)`);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
