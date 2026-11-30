# anti-slop-ui-rules

One file that stops Claude Code, Cursor, Codex and Copilot from building purple-gradient, emoji-badge, "Supercharge your workflow" interfaces.

| Without rules | With `AGENTS.md` |
| --- | --- |
| ![Before: purple gradient hero, emoji badges, hype copy](gallery/landing-before-desktop.png) | ![After: calm layout, one accent, real sample data](gallery/landing-after-desktop.png) |

Same product, same sections. The left page shows the patterns coding agents produce by default, recreated by hand. The right page follows the rules in [`AGENTS.md`](AGENTS.md). Open them live: [before](https://tolga571.github.io/anti-slop-ui-rules/examples/landing/before.html) · [after](https://tolga571.github.io/anti-slop-ui-rules/examples/landing/after.html). Try both at phone width too.

## Install (30 seconds)

Run this in your project root:

```bash
curl -fsSL -o AGENTS.md https://raw.githubusercontent.com/tolga571/anti-slop-ui-rules/main/AGENTS.md
```

Already have an `AGENTS.md`? Paste the rules under a `## UI` heading in it instead of overwriting it.

| Tool | What to do |
| --- | --- |
| Codex, Cursor, Copilot, Windsurf, Zed, Jules | They read `AGENTS.md` from the project root. Nothing else to do. |
| Claude Code | Add a `CLAUDE.md` containing the line `@AGENTS.md` (or copy the one in this repo). |
| Anything else | Paste `AGENTS.md` into the tool's custom instructions. |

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

## Want a finished UI to start from?

[QuietCraft UI Pro](https://jumpertheme.gumroad.com/l/quietcraft-ui-pro) is a React 19 + Tailwind v4 dashboard kit built with these rules: light and dark tokens, data table, command palette, charts and modals, plus the rules files already wired in. The rules in this repo are free and stay free.

## Contributing

Found a pattern agents keep producing that these rules don't catch? Open an issue with a screenshot and the prompt you used. Before/after pairs for the gallery are welcome as pull requests.

## Credits and license

The rules are adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, licensed CC BY 4.0. They were rewritten and condensed into a single agent instructions file, and the examples and gallery are new.

This repository is licensed [CC BY 4.0](LICENSE). You can use, change and redistribute it, including commercially, with credit.
