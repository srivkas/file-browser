# Level 8, exercise 5: draw the lanes first

Three teammate files in `.claude/agents/`, one per layer, each saying what it owns, what it never edits, whom to message for a change outside its lane, and what "done" means as a command.

| Lane | Owns | Done when this passes |
| --- | --- | --- |
| `lib-dev` | `src/lib/**`, except `format.ts`, `format.test.ts` and `tree.ts` | `npx vitest run src/lib && npm run typecheck` |
| `ui-dev` | `src/components/**`, `src/lib/format.ts`, `src/lib/format.test.ts` | `npm run typecheck && npx eslint src/components src/lib/format.ts --max-warnings 0 && npx vitest run src/components src/lib/format.test.ts` |
| `style-dev` | `src/styles/app.css` | The Level 6 CSS token check on `app.css` exits 0 |
| The lead | `src/App.tsx`, `src/main.tsx`, `src/lib/tree.ts` (the shared types), `src/styles/tokens.css`, `src/safety-lint.test.ts`, `package.json`, `eslint.config.js`, `CLAUDE.md`, `.claude/**` | `npm run check` |

The lead's files are named in all three agent files, under "You never edit".

## Decisions

- **`format.ts` belongs to `ui-dev`** (the owner's call). Almost every feature adds a string. With the lead owning it, every teammate would have to ask the lead for every label.
- **`tree.ts` stays with the lead:** its types (`FileNode`, `DirNode`) are used by both lib and components.
- **Class names in components are `ui-dev`'s; their rules in `app.css` are `style-dev`'s.** A new color or size is a request to the lead for a token, never a hard-coded value.
- All three use `sonnet`, the cheaper model, with edit tools and Bash for their done command.

## Checked, not assumed

A script mapped every tracked file in `src/` to the lane rules. The first run found one file with no owner, `src/safety-lint.test.ts`, the test that keeps the lint safety rules honest. It went to the lead, next to `eslint.config.js`. The second run: 47 files, 0 without exactly one owner.

All three done commands pass on the current tree: `lib-dev` 137 tests, `ui-dev` 28 tests, `style-dev` exit 0.

`CONTRACT.md` has a new "Agent teams" section. Both rows are advisory: nothing locks a file, so the lanes work only if each teammate keeps to its own.
