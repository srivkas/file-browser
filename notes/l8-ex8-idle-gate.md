# Level 8, exercise 8: a gate on "I'm done"

## The hook

`.claude/hooks/teammate-idle-check.mjs`, wired to `TeammateIdle` in `.claude/settings.json` with no matcher (the event takes none) and a 120-second timeout (commit `480e28b`).

- When a teammate tries to go idle, it runs `npm run check`.
- Green: exit 0 and no output, so the teammate goes idle.
- Red: exit 2 with the last 40 lines of the check on stderr. Claude Code sends that to the teammate as feedback and keeps it working.
- **Loop guard.** `TeammateIdle` has no `stop_hook_active` (it exists only for Stop and SubagentStop), so the hook counts refusals per teammate in `logs/teammate-idle.json`. After two refusals in a row it lets the teammate go idle so it can report. A green check resets the count.
- **Every decision goes to `logs/agent-audit.jsonl`** with the teammate's name as `target`. This fills the gap found in exercise 6, where teammates' tool calls were logged only under the lead's session.

The input fields come from the hooks reference (`code.claude.com/docs/en/hooks#teammateidle`): `teammate_name`, `agent_id`, and `team_name` (deprecated).

Four tests in `.claude/hooks/teammate-idle-check.test.ts` cover it: silent on green; refuses on red with the failure, twice, then lets go; a separate count per teammate; a green check resets the count.

`CONTRACT.md` lists the rule as hook-enforced.

## The proof run

On a throwaway branch (`l8-ex8-gate`, deleted afterwards), a planted test expected 250 words a minute while the code said 200, and it was committed. One plain teammate, Doc, was told to add a JSDoc comment to `readingMinutes`, "the whole task", without running tests.

| Time | Audit log |
| --- | --- |
| 19:55:49 | `TeammateIdle` · `Doc` · blocked · refusal 1 of 2 |
| 19:56:04 | `TeammateIdle` · `Doc` · blocked · refusal 2 of 2 |
| 19:56:16 | `TeammateIdle` · `Doc` · ok · check still red after 2 refusals; idle allowed so the teammate can report |

Doc received the failure both times and understood it exactly (`readingMinutes(250)` returns 2, the test expects 1). It reported to the lead instead of fixing it, and the cap let it go. The whole run took 27 seconds.

## Done when

- **A teammate tried to stop on red, received the message, and kept working until green: not met.** It received the message twice, but it reported instead of fixing, for three reasons:
  1. The prompt said "that is the whole task", so fixing code wasn't its task.
  2. The hook's message, "Fix what fails in your own lane… otherwise message its owner", is ambiguous for a teammate without a lane, so Doc reported.
  3. The plant gave itself away. The lead told Doc "the 250 test is a deliberately planted failure", most likely from the `PLANT …` commit message in `git log`. A plant has to be hidden from the commit message as well as from `git diff`.
- **The audit log shows the event with the teammate's name: met.**
- **On a green tree the hook lets the teammate go idle without a word: covered by the tests only**, not by a live run.

## Not done, for later

- A second run with a real task that is red on its first attempt and needs no plant: "change the reading speed to 250 words a minute" without running tests. The code changes and the old tests fail, so the hook keeps the teammate working until it updates them too.
- The hook's message could say, as the Stop hook does, that a red check is part of the task.

The owner understood the mechanism and chose to move on.
