# Level 8, exercise 3: move the last component strings, with /goal

The Level 8 exercise 2 debate (`notes/l8-ex2-debate-team.md`) found that twelve strings in two components break the strings rule in `CLAUDE.md`. This prompt moves them. It runs in one fresh session, not an agent or a team: one small, connected change with a finish line that printed output can prove. From the repo root:

```
claude
```

Then type the goal below.

---

```
/goal Move every user-visible string in src/components/DetailPane.tsx and
src/components/FolderPicker.tsx into src/lib/format.ts, following the
existing pattern (format.ts:83-92), reusing the existing 'Unknown'.
Proof: `grep -nE "<dt>[A-Z]|>EXIF<|Loading image|No EXIF|'Unknown'|Choose folder" src/components/*.tsx`
prints nothing, and `npm run check` is green, with a test for each new
format.ts function.
Must not change: the text the user sees, dependencies, or any file other
than those two components, format.ts and its test file.
Limit: stop and report after three red checks in a row.
```

---

After it finishes: run the `component-strings` workflow (`.claude/workflows/component-strings.js`) as an independent audit, ask the `rule-reviewer` agent to review the diff, and commit only after the owner approves.
