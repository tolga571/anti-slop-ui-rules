# anti-slop-ui-rules

One file that stops Claude Code, Cursor, Codex and Copilot from building purple-gradient, emoji-badge, "Supercharge your workflow" interfaces.

| Without rules | With `AGENTS.md` |
| --- | --- |
| ![Before: purple gradient hero, emoji badges, hype copy](gallery/landing-before-desktop.png) | ![After: calm layout, one accent, real sample data](gallery/landing-after-desktop.png) |

Same product, same sections. The left page shows the patterns coding agents produce by default, recreated by hand. The right page follows the rules in [`AGENTS.md`](AGENTS.md). Open them live: [before](https://tolga571.github.io/anti-slop-ui-rules/examples/landing/before.html) · [after](https://tolga571.github.io/anti-slop-ui-rules/examples/landing/after.html). Try both at phone width too.

## Install (30 seconds)

Pick your tool. Every command runs from your project root.

**Claude Code** (as a plugin, so it works in every project):

```
/plugin install anti-slop-ui --marketplace tolga571/anti-slop-ui-rules
```

**Cursor**:

```bash
mkdir -p .cursor/rules && curl -fsSL -o .cursor/rules/anti-slop-ui.mdc https://raw.githubusercontent.com/tolga571/anti-slop-ui-rules/main/rules/cursor/anti-slop-ui.mdc
```

**Windsurf**:

```bash
mkdir -p .windsurf/rules && curl -fsSL -o .windsurf/rules/anti-slop-ui.md https://raw.githubusercontent.com/tolga571/anti-slop-ui-rules/main/rules/windsurf/anti-slop-ui.md
```

**GitHub Copilot** (applies to UI files only):

```bash
mkdir -p .github/instructions && curl -fsSL -o .github/instructions/anti-slop-ui.instructions.md https://raw.githubusercontent.com/tolga571/anti-slop-ui-rules/main/rules/copilot/anti-slop-ui.instructions.md
```

**Codex, Zed, Jules or anything that reads `AGENTS.md`**:

```bash
curl -fsSL -o AGENTS.md https://raw.githubusercontent.com/tolga571/anti-slop-ui-rules/main/AGENTS.md
```

Already have an `AGENTS.md`? Paste the rules under a `## UI` heading in it instead of overwriting it. For any other tool, paste [`AGENTS.md`](AGENTS.md) into its custom instructions.

All tool files are generated from `AGENTS.md` by `node scripts/build.mjs`, so they never drift apart.

Prefer a single download? [Get the pack on Gumroad](https://jumpertheme.gumroad.com/l/anti-slop-ui-rules) for free and you'll get an email when the rules change.

## What the rules cover

Eight passes, in the order that fixes the most with the least work:

1. **Spacing**: one 4px-based scale, grouping by distance, matching row heights
2. **Color**: one neutral ramp, one accent, hairline borders, no gradients, glows or blobs
3. **Icons**: one family, one stroke, no emoji in the UI
4. **Copy**: sentence case, a banned-word list, realistic data
5. **Typography**: two weights, a short scale, tabular numbers
6. **Layout**: structure from content, not the hero + three cards template
7. **Details**: focus states, hit targets, form errors, loading states
8. **Motion**: short, functional, respects reduced motion

The file ends with a checklist the agent runs before it says it's done, and it tells the agent to say when it couldn't check something.

## Tips

- Ask for a review pass on existing screens: *"Review src/pages/Home.tsx against AGENTS.md and fix every violation."*
- If your project has a design system, keep it. The rules say the existing system wins.
- Rules shape the output; they don't replace looking at it. Open the page at 375px and in dark mode before you ship.

## Want a finished UI or deterministic agent hooks?

The rules in this repo are free and stay free. If you want production-ready kits built with the same craft:

- **[Craft UI & Design Pack ($39 — save $14)](https://jumpertheme.gumroad.com/l/craft-ui-design-pack)** — `QuietCraft UI Pro` + `DeckForge Studio` together.
- **[QuietCraft UI Pro ($24)](https://jumpertheme.gumroad.com/l/quietcraft-ui-pro)** — React 19 + Tailwind v4 dashboard kit built with these rules: light and dark tokens, data table, command palette, charts and modals, plus the rules files already wired in.
- **[DeckForge Studio ($29)](https://jumpertheme.gumroad.com/l/deckforge-studio)** — Local-first editorial carousel and social thread studio (PNG, PDF, ZIP export in the browser).
- **[AgentGuardrails Pro ($19)](https://jumpertheme.gumroad.com/l/agent-guardrails-pro)** — Deterministic Node.js `PreToolUse` security/scope hooks (`.env`, private keys, `git reset --hard`) + bounded `Stop` test verification gate (`MAX_RETRIES=2`) + [free MIT `agent-context-audit` CLI](https://github.com/tolga571/agent-context-audit).

Use code `FIRST20` at checkout for 20% off (first 50 buyers).

## Contributing

Found a pattern agents keep producing that these rules don't catch? Open an issue with a screenshot and the prompt you used. Before/after pairs for the gallery are welcome as pull requests.

## Credits and license

The rules are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, licensed CC BY 4.0. They were rewritten and condensed into a single agent instructions file, and the examples and gallery are new.

This repository is licensed [CC BY 4.0](LICENSE). You can use, change and redistribute it, including commercially, with credit.
