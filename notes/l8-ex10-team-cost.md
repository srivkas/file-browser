# Level 8, exercise 10: what the team cost

## The two runs

Measured in one unit, tokens per model, summed from the transcripts (lead session plus every teammate transcript under `subagents/`, each model call counted once by its message id).

| | Exercise 6 team: reading time | Level 7 ex. 5 single session: the Words row |
| --- | --- | --- |
| Session | `176e9b82` and 3 teammate transcripts | `e78b45b1` |
| Who worked | A lead on opus, lib-dev, ui-dev and style-dev on sonnet | One session on opus, under `/goal` |
| What it built | A function in `src/lib` with tests, a label and formatter in `format.ts` with tests, a row in `DetailPane.tsx`, a CSS rule | A function in `src/lib`, a formatter in `format.ts`, a row in `DetailPane.tsx` (the tests were written beforehand) |
| Total tokens | 1,831k | 396k |
| Opus | 1,225k: 1,170k cache read, 48k cache write, 6.4k output, 18 calls | 396k: 357k cache read, 36k cache write, 3.8k output, 7 calls |
| Sonnet | 606k: 512k cache read, 88k cache write, 6.2k output, 22 calls | none |

The team used about 4.6 times the tokens for a feature of a similar size. Most of the gap is cache reads: each teammate is a whole session that re-reads its context on every call, and the lead re-reads the team's messages. The team's figure also includes the lead's work after the build (the commit the owner asked for), so the build alone was somewhat less.

The two tasks are comparable, not identical: reading time added a CSS rule, and the Words row's tests already existed.

## Where a team earned its price, and where it didn't

- **Earned it: exercise 2.** Three debaters all changed position, and the rule in `CLAUDE.md` changed with them. One reviewer would not have produced that.
- **Didn't: exercise 4.** A team of two gave the same answer as one subagent, for about twice the cost.
- **Didn't: exercise 6.** A small feature that one session builds as well, for about 4.6 times the tokens.

## The models, decided

Teammates on sonnet, set in their agent files: their work is narrow and defined by the task. The lead on opus: it designs the tasks and interfaces and approves the teammates' plans. Written into `CLAUDE.md` under the tool table, with a new row for agent teams.
