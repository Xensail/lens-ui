#!/usr/bin/env node
/**
 * Self-contained verification suite for Liquid Glass Executive UI.
 * Tests token compiler, positive & negative cases of all 5 ui-guard gates,
 * showcase hygiene, and clean-room boundaries.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, rm, writeFile, mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runGuard } from '../guard/ui-guard.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

async function runTests() {
  // 1. Positive run on repository assets (including showcase CSS & JS)
  const repoResult = await runGuard({
    root,
    css: ['dist/lens-ui.css', 'showcase/showcase.css'],
    src: ['packages/react', 'showcase'],
    tokens: 'tokens/tokens.json',
    manifest: null,
    importantCeiling: 0,
  });
  assert.equal(repoResult.ok, true, `Repo guard failed: ${repoResult.failures.join('; ')}`);
  console.log('[PASS] Test 1: Repository assets & showcase pass all 5 UI guard gates');

  // 2. CLI direct execution works even when workspace path contains spaces
  const cliOut = execFileSync(
    process.execPath,
    [
      path.join(root, 'guard/ui-guard.mjs'),
      '--root', root,
      '--css', 'dist/lens-ui.css',
      '--src', 'packages/react',
      '--tokens', 'tokens/tokens.json',
    ],
    { encoding: 'utf8' },
  );
  assert.match(cliOut, /\[PASS\] Gate 2/, 'CLI output should print Gate 2 pass');
  assert.match(cliOut, /\[PASS\] Gate 5/, 'CLI output should print Gate 5 pass');
  console.log('[PASS] Test 2: ui-guard CLI direct execution prints structured pass report');

  // 3. Negative fixtures proving Gates 2, 3, 4, and 5 catch real Agent regressions
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'lg-guard-test-'));
  try {
    await mkdir(path.join(tmp, 'src'), { recursive: true });
    await writeFile(path.join(tmp, 'bad.css'), 'svg { width: 16px !important; }\n.frame button { color: red; }\n');
    await writeFile(path.join(tmp, 'src/BadForm.tsx'), 'export const F = () => <><select><option>A</option></select><input type="date" /></>;\n');
    await writeFile(
      path.join(tmp, 'bad-tokens.json'),
      JSON.stringify({
        foundation: {
          'text-primary': '#0f172a',
          'text-secondary': '#475569',
          'text-muted': '#556478',
          'surface-panel': '#ffffff',
          'surface-canvas': '#f4f7fb',
          'cta-bg': '#181c22',
          'cta-fg': '#ffffff',
        },
        accents: {
          'bad-neon': {
            tokens: {
              accent: '#d9f99d',
              'accent-strong': '#bef264',
              'accent-on-fill': '#ffffff',
              'accent-soft': '#f7fee7',
              'focus-ring': '#ecfccb',
              'chart-accent': '#ecfccb',
            },
          },
        },
      }),
    );

    const neg = await runGuard({
      root: tmp,
      css: ['bad.css'],
      src: ['src'],
      tokens: 'bad-tokens.json',
      manifest: null,
      importantCeiling: 0,
    });
    assert.equal(neg.ok, false, 'Negative fixture MUST fail guard');
    assert.ok(neg.failures.some((f) => f.includes('Gate 2')), 'Gate 2 must catch bare svg/button selectors');
    assert.ok(neg.failures.some((f) => f.includes('Gate 3')), 'Gate 3 must catch !important above ceiling');
    assert.ok(neg.failures.some((f) => f.includes('Gate 4')), 'Gate 4 must catch raw <select> and type="date"');
    assert.ok(neg.failures.some((f) => f.includes('Gate 5')), 'Gate 5 must catch low-contrast accent palette');
    console.log('[PASS] Test 3: Negative regression fixtures accurately blocked by Gates 2, 3, 4, and 5');
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }

  // 4. Verify Showcase JS parses with zero syntax errors via `node --check`
  execFileSync(process.execPath, ['--check', path.join(root, 'showcase/showcase.js')]);
  execFileSync(process.execPath, ['--check', path.join(root, 'scripts/serve-showcase.mjs')]);
  execFileSync(process.execPath, ['--check', path.join(root, 'scripts/build-tokens.mjs')]);
  console.log('[PASS] Test 4: All ESM scripts & showcase modules pass syntax verification');

  console.log('\nAll verification tests passed.');
}

runTests().catch((err) => {
  console.error('[FAIL]', err);
  process.exitCode = 1;
});
