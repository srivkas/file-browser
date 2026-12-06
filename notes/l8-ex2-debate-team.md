# Level 8, exercise 2: a team of three settles one question

The question: `CLAUDE.md` said "display strings only in `src/lib/format.ts` — never in components", yet twelve strings were still written in components, mostly `src/components/DetailPane.tsx` (Size, Type, Modified, Lines, Words, Loading image…, Dimensions, Unknown, EXIF, No EXIF data.) and `src/components/FolderPicker.tsx` (Choose folder). Do they break the rule, and what should the project do?

## The team

Three named teammates, all of the `rule-reviewer` agent type (Read, Grep, Glob only), so none could edit a file:

| Teammate | Position it defended |
| --- | --- |
| Strict | Every visible word moves to `format.ts`, no exceptions |
| Labels | Fixed one-word labels are not display strings; the rule is about formatted or computed text |
| Middle | Sentences and messages move, single-word labels stay |

Each had to message the other two directly with a file-and-line refutation, answer the ones it received, and only then report to the lead.

## How the positions fell

- Labels fell to Strict and Middle. `format.ts` already held one-word labels (`'Preview'`, `'Filter'`), and `prompts/l6-ex2-filetree-strings.md` had moved FileTree's labels on this same rule. Nothing separated `'Filter'`, which moved, from `'Size'`, which stayed. `DetailPane.tsx` also builds `` `${w} × ${h} px` `` inline, which breaks the rule even on Labels' own reading.
- Middle fell to Strict. No written threshold separates a sentence from a word, and `'Filter'`, the argument Middle had used against Labels, is itself a single word that moved.
- Strict stood, modified. Labels and Middle showed that the rule is "Advisory" in `CONTRACT.md` and that the owner had once left such strings unfixed. So a violation is reported and then moved as a separate, approved change, not fixed on the spot. Strict held that "Advisory" describes enforcement, not what the rule says.

## Verdict and what the owner chose

Verdict: all twelve strings break the rule. The owner chose to split the mixed sentence in `CLAUDE.md` into two rules: calculations in `src/lib/`, and every user-visible string in `format.ts`, labels and aria-labels included. `CONTRACT.md` now has one Advisory row per rule. The strings themselves have not moved yet, so they remain a known violation.

## What the exercise showed

- Direct teammate-to-teammate messages worked: each teammate quoted the others' points back with evidence.
- The first reports reached the lead before the replies had arrived, so they looked one-way. The lead had to ask each teammate to answer what it received before giving the verdict.
- The decisive point came from a teammate defending a losing position: Middle's `'Filter'` argument against Labels also undercut Middle.
