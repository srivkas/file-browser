# Level 8, exercise 6: reading time, built by a team of three

Run from a clean, committed tree on `feat/level-8`, in a fresh session started with the shared task list, in Auto mode (Shift+Tab) so the teammates' permission prompts don't wait on the owner:

```
CLAUDE_CODE_ENABLE_TODO_TOOLS=1 claude
```

---

Create an agent team of three teammates to build one feature: an estimated reading time for text files in the detail pane, shown as a "Reading time" row below "Words".

Teammates, one per lane, each spawned from its agent file in .claude/agents/, on its own model (sonnet):
- "lib-dev" (agent type lib-dev): add src/lib/reading.ts with readingMinutes(words: number): number — 200 words per minute, rounded up; 0 words gives 0. Tests in src/lib/reading.test.ts.
- "ui-dev" (agent type ui-dev): in src/lib/format.ts add the label "Reading time" and formatReadingTime(minutes: number): string — 0 gives "Under a minute", 1 gives "1 min read", n gives "n min read" — with tests in format.test.ts. In src/components/DetailPane.tsx show the row below "Words" for text files, using countWords and readingMinutes, with className="reading-time" on its <dd>.
- "style-dev" (agent type style-dev): in src/styles/app.css style .reading-time as muted secondary text, using only the variables in tokens.css.

Ownership is the lanes in the agent files: nobody edits a file outside its own lane. The shared files stay with you, the lead; if a teammate needs one changed, it asks you.

Put the work on the shared task list as three tasks, one per teammate. ui-dev's task is blocked by lib-dev's task, because the row needs readingMinutes. Each task's description carries the interface above, so nobody has to guess.

Each teammate's part is done only when the done command in its agent file passes. The feature is done when npm run check exits 0 — print its exit code and the Tests line. Don't commit. Shut each teammate down when its task is done, and at the end list every changed file with the teammate that changed it.
