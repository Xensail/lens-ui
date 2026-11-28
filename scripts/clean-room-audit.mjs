#!/usr/bin/env node
/**
 * Clean-Room & Packaging Compliance Auditor.
 * Verifies zero company branding, zero internal ticket leaks, zero secrets,
 * consistent MIT license metadata, and portable Skill integrity before GitHub push.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const FORBIDDEN_PATTERNS = [
  { name: 'internal-ticket-code', re: /\b(?:R-\d{2,3}|W-\d{2,3}|T-\d{2,3})\b/ },
  { name: 'company-brand-cn', re: /(?:货拉拉|多拉汽车|拉拉科技|lala-logo|wb2-truck|pn5-truck)/i },
  { name: 'company-abbr', re: /\bhll\b/i },
  { name: 'third-party-design-brand', re: /(?<!-)\b(?:apple|macos|ios|yamanote)\b|ease-apple|lake house|task-manager/i },
  { name: 'secret-key', re: /\b(?:sk-[A-Za-z0-9_-]{12,}|wbsp_[A-Za-z0-9_-]{8,}|eyJ[A-Za-z0-9_-]{10,}\.)\b/ },
  { name: 'local-user-path', re: /\/Users\/[A-Za-z0-9_.-]+\// },
];

async function walkAll(dir) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    if (['.git', 'node_modules'].includes(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walkAll(full)));
    else out.push(full);
  }
  return out;
}

const files = await walkAll(root);
const issues = [];

for (const file of files) {
  const rel = path.relative(root, file);
  if (rel === 'scripts/clean-room-audit.mjs') continue;
  const content = await readFile(file, 'utf8');
  for (const rule of FORBIDDEN_PATTERNS) {
    const match = content.match(rule.re);
    if (match) {
      issues.push(`${rel}: matched forbidden rule [${rule.name}] ("${match[0]}")`);
    }
  }
}

// Verify license consistency across LICENSE, package.json, plugin.json
const licText = await readFile(path.join(root, 'LICENSE'), 'utf8');
const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const plugin = JSON.parse(await readFile(path.join(root, 'plugin.json'), 'utf8'));
if (!licText.includes('MIT License') || pkg.license !== 'MIT' || plugin.license !== 'MIT') {
  issues.push('License mismatch across LICENSE, package.json, and plugin.json');
}

// Verify portable Skill YAML frontmatter & relative links
const skillDir = path.join(root, 'skills/lens-ui');
const skillMd = await readFile(path.join(skillDir, 'SKILL.md'), 'utf8');
const fmMatch = skillMd.match(/^---\n([\s\S]*?)\n---/);
if (!fmMatch) {
  issues.push('skills/lens-ui/SKILL.md missing YAML frontmatter');
} else {
  const fm = fmMatch[1];
  if (!/^name:\s*lens-ui$/m.test(fm)) {
    issues.push('SKILL.md frontmatter missing exact `name: lens-ui`');
  }
  if (!/^description:\s*/m.test(fm)) {
    issues.push('SKILL.md frontmatter missing `description:`');
  }
}

for (const [, linkTarget] of skillMd.matchAll(/\]\((\.\/[^)#]+)\)/g)) {
  const resolved = path.resolve(skillDir, linkTarget);
  if (!existsSync(resolved)) {
    issues.push(`SKILL.md broken relative link: ${linkTarget}`);
  }
}

// Ensure bundled skill script stays identical to root guard/ui-guard.mjs
const rootGuard = await readFile(path.join(root, 'guard/ui-guard.mjs'), 'utf8');
const skillGuard = await readFile(path.join(skillDir, 'scripts/ui-guard.mjs'), 'utf8');
if (rootGuard !== skillGuard) {
  issues.push('skills/lens-ui/scripts/ui-guard.mjs drifted from guard/ui-guard.mjs');
}

if (issues.length > 0) {
  console.error('[FAIL] Clean-Room Audit failed:');
  for (const item of issues) console.error(`  - ${item}`);
  process.exitCode = 1;
} else {
  console.log(`[PASS] Clean-Room Audit clean across ${files.length} files (0 brand/ticket/secret leaks, valid MIT & portable Skill).`);
}
