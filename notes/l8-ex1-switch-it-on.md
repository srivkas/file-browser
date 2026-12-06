# Level 8, exercise 1: switch it on, and see what changed

Agent teams are on for the project: `"CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"` in `.claude/settings.json` (commit `2bc91ca`). The owner asked a fresh session, twice, which tools it has for coordinating with other agents.

## What each switch gives the lead

| Started with | Coordination tools the session listed |
| --- | --- |
| `claude` (teams on) | `Agent`, `ListAgents`, `SendMessage` (the mailbox), `TaskStop` |
| `CLAUDE_CODE_ENABLE_TODO_TOOLS=1 claude` | The same, plus `TaskCreate`, `TaskGet`, `TaskList`, `TaskUpdate`: the shared task list |

Without the task-list switch, a team can talk but has no shared list of who does what. With it, the lead can put work on a list that teammates claim, update and wait on.

## A teammate nobody asked for

In the session with both switches: "Have a helper named Scout read src/lib/tree.ts and summarize it." The word "team" was never used.

It launched as a teammate: "Teammate @Scout finished". Scout sent its summary to `team-lead` through the mailbox, and after it finished the lead said Scout was idle, still remembered the file, and could be sent another message. A subagent would have returned its result and ended.

Why: with teams on, a helper that is given a name starts as a teammate. A teammate is a whole session that stays alive, so it costs more than a subagent that returns and ends.

## When this project wants the switch off

Added to `CLAUDE.md` under "Working on your own": turn it off for one-shot delegation, and always for BMAD stories, which `.claude/rules/bmad-stories.md` says are coded by a fresh subagent that gets only the spec.
