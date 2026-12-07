# Pilot plan: Claude Code with a shared harness, on one service

## Why a pilot

We want to know whether Claude Code, set up the way this course set up `file-browser`, makes one team ship faster without shipping worse. A pilot answers that on one project, with three people, against numbers we take before we start. It also makes sure that what works ends up in the repo, not in one person's head. Skipping the pilot, and pushing rules on everyone before anyone has shown they help, is the failure mode this plan avoids.

## Scope

- **One project:** a mid-sized service the team owns, with tests and CI that run on every pull request.
- **In scope:** everyday development work on that service: bug fixes, small features, reviews, refactors.
- **Out of scope:** other repositories, production access, infrastructure changes, anything that touches secrets.

## People

| Role | Who | Time |
| --- | --- | --- |
| Champion | A senior developer the team listens to (not a manager) | About a day a week on the pilot itself: setup, help, the weekly review |
| Developer | One mid-level developer | Normal work, done with Claude Code |
| Developer | One junior developer | Normal work, done with Claude Code |

The team lead approves the plan and the end-of-pilot decision, and stays out of the daily work.

## Timeline: six weeks

| Week | What happens |
| --- | --- |
| 1 | Baseline and setup. No agent writes code yet |
| 2 | Interactive work only, with every guard on |
| 3 | `/goal` for fixes with a test, and a headless audit in CI |
| 4 | Read-only parallel work: reviews by several agents, workflows over many files |
| 5 | A small feature built by an agent team, with ownership lanes and the idle gate |
| 6 | Measure, compare with the baseline, decide |

Each step needs the one before it to have gone well. If week 2 shows a guard gap, week 3 waits until it is closed.

## Week one, day by day

1. **Monday: the baseline.** The champion pulls the last six weeks of merged pull requests from GitHub, with their issues: when each issue opened, when its pull request opened, when it merged, and whether a revert or hotfix followed. These four numbers can't be reconstructed afterwards.
2. **Tuesday: the harness goes into the repo.** The champion copies this course's `.claude/` layer into the service and adapts it: `CLAUDE.md` with the service's own conventions and check command, `CONTRACT.md`, the permission deny list, the hooks, the read-only reviewer agent. It is reviewed as an ordinary pull request.
3. **Wednesday: the guards are tested.** The champion runs one red-path test of every guard: a forbidden shell write, an edit to a protected file, a push to `main`. A guard that doesn't block is fixed before Thursday.
4. **Thursday: a session for the two developers.** How to start a session, what the guards do, how to read the audit log, how to write a task with a check that proves it done.
5. **Friday: the first real task, together.** One small fix, done interactively by each developer with the champion beside them.

## What is in the repo on day one

- `CLAUDE.md`: how to run the check, the conventions that differ from defaults, the known pitfalls, and the tool table: which tool for which shape of work, and what each one cost.
- `CONTRACT.md`: every rule with who enforces it, and its known gaps, stated honestly.
- Permissions: a deny list for secrets, and an `ask` rule for any push to `main`.
- Hooks: a shell guard against writes into source folders, a file guard for protected files, an audit log of every tool call, and a gate that keeps an agent or a teammate working while the check is red.
- Agents: a read-only reviewer with no edit tools, and the ownership-lane agents for week 5.
- A release check that mirrors CI before anything is merged.

## Guardrails before autonomy

Agents get more freedom only after the guards that cover that freedom exist and have been tested:

- **Before interactive work:** the deny list, the shell and file guards, the audit log.
- **Before unattended runs (`/goal`, headless):** turn and dollar limits on every run, and a condition that demands printed proof.
- **Before parallel agents:** every agent read-only until a read-only run has gone well.
- **Before an agent team edits code:** every file has exactly one owner, and the idle gate is wired in.
- **Never, at any stage:** an agent pushing to `main`, or reading secrets.

The course found gaps worth checking first in the new repo: a `sed -i ''` write that got past the shell guard, and an audit log that didn't name which teammate did what.

## What we measure

| Metric | How we count it | Baseline | Pilot target |
| --- | --- | --- | --- |
| Issue lead time | From issue opened to its pull request merged, median | Last six weeks, taken in week 1 | 30–50% shorter |
| Pull request cycle time | From pull request opened to merged, median | Last six weeks, taken in week 1 | 20–40% shorter |
| Change failure rate | Merged pull requests that needed a revert or hotfix | Last six weeks, taken in week 1 | The same or better |
| Cost per feature | Claude Code spend divided by features shipped | None: there was no spend before | Tracked, no target |

The targets are the course's suggestions for a pilot, not benchmarks. Our own baseline is the only number that will convince anyone.

Every week the champion also writes down what the team added to the repo that week: a rule, a hook, a pitfall, a skill.

## When we stop

- The change failure rate gets worse than the baseline two weeks in a row.
- A guard is bypassed and nobody notices until review.
- By week 4, lead time and cycle time haven't moved, and cost per feature is still rising.
- The champion and both developers agree it isn't helping.

## The decision in week 6

The champion presents the four numbers next to the baseline, the list of what was codified, and what went wrong. The team lead chooses one of three:
- **Roll out:** the whole team, on more projects, with the `.claude/` layer packaged so other repos can install it.
- **Extend:** another four weeks on the same scope, to settle an unclear result.
- **Stop:** keep what was codified, drop the rest.
