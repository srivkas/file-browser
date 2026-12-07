# Level 8, exercise 4: subagent or teammate?

One read-only question, the same agent file, two runtimes.

**The question:** which functions in `src/lib/format.ts` calculate instead of only formatting, breaking `.claude/rules/lib-core.md:9` ("`format.ts` only turns that data into display strings and never calculates")?

**The agent file:** `.claude/agents/rule-reviewer.md` (Read, Grep, Glob; sonnet). Its SHA-1 was `25ed67f09e315fed791830379bd752857092181b` before and after both runs: unchanged.

## The two runs

| | Subagent | Team of two (Finder, Checker) |
| --- | --- | --- |
| Started with | `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=0 claude` | `claude` (teams on from `.claude/settings.json`) |
| Found | `formatBytes` (`format.ts:6`), `extension` (`format.ts:44`) | The same two |
| `fileType` (`format.ts:53`) | Cleared on its own: it only picks between strings it is given | Finder listed it, Checker refuted it, Finder dropped it |
| Cost, whole session (`/cost`) | $0.39 | $0.71 |
| Reviewer model (sonnet) | $0.079: 8.4k cache read, 15.7k cache write, 3.9k output | $0.242: 288.4k cache read, 53.2k cache write, 8.0k output |
| Lead model (opus) | $0.312 | $0.466 |
| API time | 42 s | 1 m 36 s |
| Wall time | 2 m 10 s (probably includes time waiting for the owner) | 1 m 52 s |

The team's first two messages crossed: each teammate sent its analysis before reading the other's, and the lead had to tell them to read each other's message and settle the one difference. At the end the lead had sent shutdown requests that neither teammate had yet confirmed.

## What the team found that the subagent did not

Nothing. Both reached the same two functions, and both cleared `fileType` for the same reason.

The question was factual: one clear rule and a short file. One careful reviewer got there alone, and a peer only added cost. The reviewer model's share went up about three times, mostly cache reads (8.4k to 288.4k), as the two teammates passed their context back and forth. A team earns its price where there is room to disagree. In exercise 2, all three debaters changed position and the rule in `CLAUDE.md` changed with them.

## Asides

- On a Pro subscription the dollar figures are API-price estimates, not charges: they show how much of the usage limit each run took.
- Both runs agree with GitHub issue #2: `formatBytes` and `extension` calculate in `format.ts`. They are reported, not fixed.
