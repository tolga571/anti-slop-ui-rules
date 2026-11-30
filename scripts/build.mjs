// Generates the per-tool rule files from AGENTS.md, the single source of truth.
// Usage: node scripts/build.mjs          write the files
//        node scripts/build.mjs --check  exit 1 if any file is out of date
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const rules = readFileSync(join(root, 'AGENTS.md'), 'utf8').replace(/\r\n/g, '\n').trimEnd() + '\n';

const SUMMARY = 'UI rules that stop coding agents from producing AI-looking interfaces (spacing, color, icons, copy, type, layout, details and motion).';
const SKILL_DESCRIPTION =
  'Use when building, changing or reviewing any user interface (React, Vue, Svelte, HTML, CSS, Tailwind, emails, docs sites), ' +
  'or when the user asks to make a screen look less AI-generated. Gives spacing, color, icon, copy, typography, layout, detail and motion rules plus a final checklist.';
const UI_GLOBS = '**/*.{tsx,jsx,vue,svelte,astro,html,css,scss,mdx}';

const frontmatter = (fields) =>
  '---\n' + Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n') + '\n---\n\n';
const json = (value) => JSON.stringify(value, null, 2) + '\n';

const plugin = {
  name: 'anti-slop-ui',
  version: pkg.version,
  description: SUMMARY,
  author: { name: 'tolga571' },
  homepage: 'https://github.com/tolga571/anti-slop-ui-rules',
  license: 'CC-BY-4.0',
};

const outputs = {
  'rules/cursor/anti-slop-ui.mdc': frontmatter({ description: SUMMARY, globs: '', alwaysApply: 'true' }) + rules,
  'rules/windsurf/anti-slop-ui.md': frontmatter({ trigger: 'always_on' }) + rules,
  'rules/copilot/anti-slop-ui.instructions.md': frontmatter({ applyTo: `"${UI_GLOBS}"` }) + rules,
  'plugins/anti-slop-ui/skills/anti-slop-ui/SKILL.md':
    frontmatter({ name: 'anti-slop-ui', description: JSON.stringify(SKILL_DESCRIPTION) }) + rules,
  'plugins/anti-slop-ui/.claude-plugin/plugin.json': json(plugin),
  '.claude-plugin/marketplace.json': json({
    name: 'anti-slop-ui-rules',
    owner: { name: 'tolga571' },
    metadata: { description: SUMMARY },
    plugins: [{ name: plugin.name, source: './plugins/anti-slop-ui', description: SUMMARY, version: pkg.version }],
  }),
};

const check = process.argv.includes('--check');
const stale = [];
for (const [rel, content] of Object.entries(outputs)) {
  const file = join(root, rel);
  const current = existsSync(file) ? readFileSync(file, 'utf8') : null;
  if (current === content) continue;
  stale.push(rel);
  if (!check) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
}

if (check && stale.length) {
  console.error(`Out of date, run "node scripts/build.mjs":\n  ${stale.join('\n  ')}`);
  process.exit(1);
}
console.log(stale.length ? `${check ? 'Stale' : 'Wrote'}: ${stale.join(', ')}` : 'All rule files up to date.');
