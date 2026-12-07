# Level 8, exercise 6: one feature, three teammates

**The feature:** an estimated reading time for text files, a "Reading time" row below "Words" in the detail pane (200 words a minute, rounded up; "Under a minute", "1 min read", "N min read").

**The prompt:** `prompts/l8-ex6-reading-time.md`. It gave each teammate its lane, its interface (`readingMinutes(words)`, `formatReadingTime(minutes)`, the class `reading-time`) and the dependency. It was run with `CLAUDE_CODE_ENABLE_TODO_TOOLS=1 claude`, in Auto mode. Committed by the lead at the owner's request as `a72b0fc`.

## Every changed file, with the teammate that changed it

From each teammate's transcript (`<lead session>/subagents/agent-a<name>-*.jsonl`):

| File | Changed by | Owner from exercise 5 |
| --- | --- | --- |
| `src/lib/reading.ts`, `src/lib/reading.test.ts` | lib-dev (Write) | lib-dev |
| `src/lib/format.ts`, `src/lib/format.test.ts` | ui-dev (Edit) | ui-dev |
| `src/components/DetailPane.tsx` | ui-dev (Edit) | ui-dev |
| `src/styles/app.css` | style-dev (`sed -i` through Bash) | style-dev |

The lead edited no file in `src/`. It only created the tasks, checked the result, and committed when the owner asked.

## The task list

The lead made three tasks, gave each an owner, and set `addBlockedBy: ["1"]` on ui-dev's task. lib-dev finished at 12:17:31 and messaged ui-dev directly: "readingMinutes is ready, so task #2 is unblocked." ui-dev set its task `in_progress` at 12:17:37 and then edited `DetailPane.tsx`.

A blocked task doesn't stop the teammate. ui-dev edited `format.ts` at 12:17:26, before the unblock: inside its own lane, so no harm done, but the dependency is advisory like the lanes.

## Time, and waiting for the owner

The prompt was sent at 12:16:56. The check was green at 12:17:55: about one minute for the whole build. There were no permission prompts in Auto mode, so the team never waited on the owner while it built. After it finished, the lead waited about two and a half minutes for the owner's "commit it with the prompt file".

## Result

`npm run check` exits 0 with 267 tests. In the browser the owner saw the "Reading time" row, muted, with the right values.

## Found on the way, not fixed

- **The Level 6 shell guard missed a write into `src/`.** style-dev changed `app.css` with `sed -i '' 's|…|…|' …`. `guard-bash.mjs` is meant to block shell writes into `src/`, `sed -i` included. Fed that command directly, it exits 0, probably because it doesn't recognise the macOS form, whose empty `''` argument comes after `-i`. So the CSS token hook, which runs only after Edit and Write, didn't run on its own. style-dev ran it by hand as its done command, and it passed.
- **The audit log doesn't name the teammate.** Every teammate's tool call is logged under the lead's session id, so the log can't tell who did what. Exercise 8 asks for the teammate's name in the log.
