# Level 8, exercise 9: steer one, stop one

A read-only team of three `rule-reviewer` teammates (Libs, Comps, Styles), one per lane, each on its own task on the shared task list. The lead was started in plan mode with `CLAUDE_CODE_ENABLE_TODO_TOOLS=1 claude`, and the owner approved its plan into Auto mode. Lead session `1c27b381`.

## What happened

| Time | Event |
| --- | --- |
| 20:14:09 | The lead, in plan mode, wrote its plan for the team and asked the owner to approve it |
| 20:17:37 | The owner approved; the lead switched to Auto |
| 20:18:20–:26 | Three tasks created, one owner each |
| 20:18:30–:35 | Libs, Comps and Styles spawned |
| 20:18:41–:47 | Each teammate sent its plan to the lead and waited for "go" |
| 20:18:44–:55 | The lead approved all three by message, and cut Comps' plan down to rules 1–4 of `src/components/CLAUDE.md` |
| 20:19:01 | Styles finished: no violations in `app.css` |
| 20:19:11, :20 | Libs reported 7 untested exports; Comps reported 5 violations |
| 20:19:22 | The owner's message reached Comps directly, two seconds after Comps had reported |
| 20:19:25–:26 | The lead marked the tasks done and sent all three a shutdown request |

From spawn to shutdown: 56 seconds.

## Done when

- **Who approved the teammates' plans: the lead.** Each teammate sent its plan to the lead, and the lead approved it by message, changing one. The owner approved only the lead's own plan. Met.
- **A teammate changed course because of the owner's message: not met.** A message typed in Comps' pane did reach Comps directly, not through the lead, but it arrived after Comps had already reported.
- **A teammate stopped and its task reassigned: not met.** Styles finished on its own before anyone could stop it.
- **The team ended by request: partly.** The lead ended it by itself once the reports were in, not because the owner asked.

What was on disk afterwards, with the lead's session still open: `~/.claude/teams/session-1c27b381/` was still there (the team folder lives as long as the lead's session), and `~/.claude/tasks/session-1c27b381/` was empty (the completed tasks had been cleared).

## What it taught

Steering and stopping need a teammate that is still working when you reach it. Read-only reviews of this small repo take under a minute, so there was nothing left to steer. Driving a team only works on tasks that take minutes.

In plan mode, the owner approves the lead's plan and the lead approves the teammates'. The owner reviews what the lead says the team will do, not what each teammate plans.

The owner chose to write this up and move on rather than run it again with longer tasks.
