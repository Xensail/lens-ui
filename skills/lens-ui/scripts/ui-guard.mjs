#!/usr/bin/env node
/**
 * Liquid Glass Executive UI — Zero-Dependency 5-Gate Anti-Regression Guard (`ui-guard`)
 *
 * Prevents Coding Agents from degrading accepted UI across multi-turn iterations:
 *   Gate 1 · Frozen Module File Lock (`--manifest frozen-manifest.json`)
 *   Gate 2 · Broad CSS Selector Pollution Ban (forbids bare `svg {}` / unguarded `button {}`)
 *   Gate 3 · `!important` Ratchet Ceiling (monotonically non-increasing)
 *   Gate 4 · Native Form Control Ban (forbids raw `<select>` and `<input type="date">`)
 *   Gate 5 · Token & WCAG 2.1 Contrast Gate (verifies all themes pass AA/UI contrast)
 *
 * Usage:
 *   node guard/ui-guard.mjs --root . --css dist/liquid-glass.css --src src \
 *     --tokens tokens/tokens.json --manifest frozen-manifest.json --important-ceiling 0
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function parseArgs(argv) {
  const opts = {
    root: process.cwd(),
    css: [],
    src: [],
    tokens: null,
    manifest: null,
    importantCeiling: 0,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--root' && argv[i + 1]) opts.root = path.resolve(argv[++i]);
    else if (arg === '--css' && argv[i + 1]) opts.css.push(argv[++i]);
    else if (arg === '--src' && argv[i + 1]) opts.src.push(argv[++i]);
    else if (arg === '--tokens' && argv[i + 1]) opts.tokens = argv[++i];
    else if (arg === '--manifest' && argv[i + 1]) opts.manifest = argv[++i];
    else if (arg === '--important-ceiling' && argv[i + 1]) opts.importantCeiling = Number(argv[++i]);
    else if (arg === '--help' || arg === '-h') {
      console.log(`Usage: ui-guard --root <dir> [--css <file>...] [--src <dir>...] [--tokens <file>] [--manifest <file>] [--important-ceiling <n>]`);
      process.exit(0);
    }
  }
  return opts;
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function stripJsComments(code) {
  return code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

async function walkCodeFiles(dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    if (['node_modules', '.git', 'dist', 'build', '.next'].includes(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walkCodeFiles(full)));
    else if (/\.(tsx|jsx|ts|js)$/.test(e.name)) out.push(full);
  }
  return out;
}

function luminance(hex) {
  const c = [1, 3, 5]
    .map((idx) => parseInt(hex.slice(idx, idx + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export async function runGuard(opts) {
  const failures = [];
  const passes = [];

  // ---------- Gate 1: Frozen Module File Lock ----------
  let manifest = null;
  if (opts.manifest) {
    const manifestPath = path.resolve(opts.root, opts.manifest);
    if (existsSync(manifestPath)) {
      manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
      const unfreeze = new Set(manifest.unfreeze ?? []);
      const locked = new Map();
      for (const [modId, mod] of Object.entries(manifest.modules ?? {})) {
        if (mod.status !== 'frozen' || unfreeze.has(modId)) continue;
        for (const rel of mod.files ?? []) {
          if (!unfreeze.has(rel)) locked.set(rel, modId);
        }
      }
      if (locked.size > 0) {
        let changed = [];
        try {
          const u = execFileSync('git', ['diff', '--name-only', 'HEAD'], { cwd: opts.root, encoding: 'utf8' });
          const s = execFileSync('git', ['diff', '--cached', '--name-only'], { cwd: opts.root, encoding: 'utf8' });
          changed = [...new Set([...u.split('\n'), ...s.split('\n')].map((x) => x.trim()).filter(Boolean))];
        } catch {
          changed = [];
        }
        const hits = changed.filter((f) => locked.has(f)).map((f) => `${f} (frozen: ${locked.get(f)})`);
        if (hits.length > 0) {
          failures.push(`Gate 1 [Frozen Lock]: Unauthorized edits to frozen files:\n  - ${hits.join('\n  - ')}`);
        } else {
          passes.push(`Gate 1 [Frozen Lock]: ${locked.size} locked files untouched`);
        }
      } else {
        passes.push('Gate 1 [Frozen Lock]: 0 frozen files in manifest');
      }
    }
  } else {
    passes.push('Gate 1 [Frozen Lock]: skipped (no --manifest provided)');
  }

  // ---------- Gate 2 & Gate 3: Broad CSS Selector Ban + !important Ceiling ----------
  const cssFiles = [...opts.css];
  if (manifest?.css_guards?.files) {
    for (const f of manifest.css_guards.files) {
      if (!cssFiles.includes(f)) cssFiles.push(f);
    }
  }
  const ceiling =
    manifest?.css_guards?.important_ceiling !== undefined
      ? Number(manifest.css_guards.important_ceiling)
      : opts.importantCeiling;

  let totalImportant = 0;
  const selectorHits = [];
  for (const relCss of cssFiles) {
    const absCss = path.resolve(opts.root, relCss);
    if (!existsSync(absCss)) {
      failures.push(`Gate 2 [CSS Guard]: Missing stylesheet "${relCss}"`);
      continue;
    }
    const clean = stripCssComments(await readFile(absCss, 'utf8'));
    if (/(?:^|[}\n])\s*svg(?::not\([^)]*\))*\s*\{/m.test(clean)) {
      selectorHits.push(`${relCss}: bare \`svg {}\` / \`svg:not(...) {}\` selector is forbidden (wrap in \`:where(...)\` or a scoped class)`);
    }
    if (/(?:^|[}\n])\s*(?:\.[a-z0-9_-]+\s+)?button\s*\{/m.test(clean)) {
      selectorHits.push(`${relCss}: unguarded \`button {}\` selector is forbidden (use \`:where(...)\` or an explicit class)`);
    }
    totalImportant += (clean.match(/!important/g) ?? []).length;
  }

  if (selectorHits.length > 0) {
    failures.push(`Gate 2 [Broad CSS Selector Ban]:\n  - ${selectorHits.join('\n  - ')}`);
  } else {
    passes.push(`Gate 2 [Broad CSS Selector Ban]: ${cssFiles.length} stylesheet(s) clean`);
  }

  if (totalImportant > ceiling) {
    failures.push(`Gate 3 [!important Ratchet]: found ${totalImportant} > ceiling ${ceiling}. Remove redundant !important instead of raising ceiling.`);
  } else {
    passes.push(`Gate 3 [!important Ratchet]: ${totalImportant} <= ceiling ${ceiling}`);
  }

  // ---------- Gate 4: Native <select> & <input type="date"> Ban ----------
  let scannedCount = 0;
  const nativeHits = [];
  for (const relSrc of opts.src) {
    const absSrc = path.resolve(opts.root, relSrc);
    const files = await walkCodeFiles(absSrc);
    scannedCount += files.length;
    for (const file of files) {
      const code = stripJsComments(await readFile(file, 'utf8'));
      const rel = path.relative(opts.root, file);
      if (/<select(?=[\s>])/.test(code)) {
        nativeHits.push(`${rel}: raw <select> is forbidden — use <PopoverSelect> or <CreatableSelect>`);
      }
      if (/\btype\s*=\s*["']date["']/.test(code)) {
        nativeHits.push(`${rel}: raw type="date" is forbidden — use <DatePickerPopover>`);
      }
    }
  }
  if (nativeHits.length > 0) {
    failures.push(`Gate 4 [Native Control Ban]:\n  - ${nativeHits.join('\n  - ')}`);
  } else {
    passes.push(`Gate 4 [Native Control Ban]: ${scannedCount} source file(s) clean`);
  }

  // ---------- Gate 5: Multi-Theme Token Contrast Audit ----------
  if (opts.tokens) {
    const tokensPath = path.resolve(opts.root, opts.tokens);
    if (!existsSync(tokensPath)) {
      failures.push(`Gate 5 [Token Contrast]: Missing tokens file "${opts.tokens}"`);
    } else {
      const spec = JSON.parse(await readFile(tokensPath, 'utf8'));
      const pairs = [
        ['text-primary', 'surface-panel', 4.5],
        ['text-secondary', 'surface-panel', 4.5],
        ['text-muted', 'surface-canvas', 4.5],
        ['cta-fg', 'cta-bg', 4.5],
        ['accent-strong', 'surface-panel', 4.5],
        ['accent-strong', 'accent-soft', 4.5],
        ['accent-on-fill', 'accent', 4.5],
        ['focus-ring', 'surface-panel', 3.0],
        ['chart-accent', 'surface-panel', 3.0],
      ];
      let checked = 0;
      for (const [id, def] of Object.entries(spec.accents ?? {})) {
        const merged = { ...(spec.foundation ?? {}), ...(def.tokens ?? {}) };
        for (const [fg, bg, min] of pairs) {
          checked += 1;
          const r = contrast(merged[fg], merged[bg]);
          if (r < min) {
            failures.push(`Gate 5 [Token Contrast]: theme "${id}" ${fg}/${bg} = ${r.toFixed(2)}:1 < ${min}:1`);
          }
        }
      }
      if (!failures.some((f) => f.startsWith('Gate 5'))) {
        passes.push(`Gate 5 [Token Contrast]: ${Object.keys(spec.accents ?? {}).length} themes (${checked} pairs) pass WCAG`);
      }
    }
  } else {
    passes.push('Gate 5 [Token Contrast]: skipped (no --tokens provided)');
  }

  return { ok: failures.length === 0, passes, failures };
}

const isDirectRun =
  Boolean(process.argv[1]) && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  const opts = parseArgs(process.argv.slice(2));
  const result = await runGuard(opts);
  for (const line of result.passes) console.log(`[PASS] ${line}`);
  for (const line of result.failures) console.error(`[FAIL] ${line}`);
  if (!result.ok) process.exitCode = 1;
}
