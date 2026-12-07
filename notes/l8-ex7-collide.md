# Level 8, exercise 7: make them collide

Two teammates, the same task twice on a throwaway branch (`l8-ex7-collide`, from `a98966a`, never pushed, deleted afterwards): a "Characters" row and a "Longest line" row in the detail pane, below "Words".

A watcher saved a snapshot of the working tree every time a file changed, and each teammate's transcript (`<lead session>/subagents/agent-a<name>-*.jsonl`) gave every Edit and Write with its time and result.

## Run 1: no lanes, split by feature

```
Create an agent team of two teammates, named Alpha and Beta, working at the same time. Use plain teammates, not the lib-dev, ui-dev or style-dev agent types.
- Alpha: add a "Characters" row below "Words" in the detail pane for text files, showing the file's character count. Add the calculation in src/lib with a test, and the label and formatter in src/lib/format.ts with a test.
- Beta: add a "Longest line" row below "Words" in the detail pane for text files, showing the length of the longest line in characters. Add the calculation in src/lib with a test, and the label and formatter in src/lib/format.ts with a test.
Each teammate builds its whole feature, end to end. Start both at once. Don't commit. When both are idle, run npm run check and print its exit code and the Tests line.
```

Both teammates edited the same three files, within seconds of each other:

| File | Alpha | Beta |
| --- | --- | --- |
| `src/lib/format.ts` | 18:26:18, :22 | 18:26:26, :27 |
| `src/lib/format.test.ts` | 18:26:27–:30 | 18:26:31–:34, interleaved with Alpha's |
| `src/components/DetailPane.tsx` | 18:26:34–:38 | 18:26:39–:46, straight after |

**Nothing was lost.** All 25 edits returned `ok`, both rows and both formatters ended up in the files, and `npm run check` exited 0 with 279 tests. The teammates didn't message each other; each told the lead only that it was done.

Why it survived: the shared files were changed only with the Edit tool, which replaces an exact piece of text in the file as it is on disk at that moment. Beta's edits to `DetailPane.tsx` came after Alpha's and touched only Beta's lines. Write, which replaces the whole file from the copy a teammate read earlier, was used only for each teammate's own new files. A Write of a shared file, or two edits to the same block of text, would have destroyed one teammate's work. Nothing prevented it; the timing was lucky.

A side effect: `tsconfig.tsbuildinfo`, a TypeScript cache, appeared in the repo root.

## Run 2: the lanes from exercise 5

The same two rows, split by lane: `lib-dev` (agent type `lib-dev`) wrote both calculations, `ui-dev` (agent type `ui-dev`) both formatters and both rows. ui-dev's task was blocked by lib-dev's.

| File | Edited by |
| --- | --- |
| `src/lib/characters.ts`, `characters.test.ts`, `longest-line.ts`, `longest-line.test.ts` | lib-dev only |
| `src/lib/format.ts`, `format.test.ts` | ui-dev only |
| `src/components/DetailPane.tsx` | ui-dev only |

No file was edited by two teammates. The teammates messaged each other this time: ui-dev told lib-dev its `format.ts` part was done, and lib-dev answered that both functions were ready. ui-dev did its `format.ts` work first, in its own lane, and started on `DetailPane.tsx` at 19:38:52, three seconds after lib-dev marked its task complete. `npm run check` exited 0 with 280 tests. No shell writes into `src/`, no `tsbuildinfo`.

## What it taught

- Without lanes, a collision is a matter of timing. The Edit tool's exact-text replacement saved run 1, not any design.
- Splitting by feature puts every teammate in the shared files (`format.ts`, `DetailPane.tsx`). Splitting by lane gives each shared file one editor, and the teammates talk at the boundary instead.
- One sentence added to `CLAUDE.md` under "Working on your own": split team work by lane, never by feature.

Both runs were thrown away with the branch. Nothing from them is in the code.
