#!/usr/bin/env node
// TeammateIdle hook: when a teammate in an agent team tries to go idle ("I'm done"), runs
// `npm run check` and keeps the teammate working while it is red. Exit 2 sends stderr to the
// teammate as feedback; exit 0 with no output lets it go idle.
//
// It never traps a teammate: TeammateIdle has no stop_hook_active, so this hook counts its own
// refusals per teammate in logs/teammate-idle.json, and after MAX_BLOCKS in a row lets it go idle.
// Every decision is written to the audit log with the teammate's name.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { appendAudit, auditEntry } from './audit-file.mjs';

const MAX_BLOCKS = 2;
// Below the timeout the hook is given in .claude/settings.json, so the hook can still answer.
const CHECK_TIMEOUT_MS = Number(process.env.TEAMMATE_IDLE_CHECK_TIMEOUT_MS ?? 100000);
const OUTPUT_LINES = 40;

function readState(file) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return {};
  }
}

function lastLines(text) {
  // eslint-disable-next-line no-control-regex -- removes the terminal's color codes
  const plain = text.replace(/\x1b\[[0-9;]*m/g, '');
  return plain.trimEnd().split('\n').slice(-OUTPUT_LINES).join('\n');
}

function main() {
  const event = JSON.parse(readFileSync(0, 'utf8'));
  const projectDir = process.env.CLAUDE_PROJECT_DIR ?? event.cwd ?? process.cwd();
  const teammate = event.teammate_name ?? event.agent_id ?? 'unknown teammate';
  const stateFile = join(projectDir, 'logs', 'teammate-idle.json');
  const state = readState(stateFile);
  const save = () => {
    mkdirSync(join(projectDir, 'logs'), { recursive: true });
    writeFileSync(stateFile, JSON.stringify(state));
  };
  const audit = (outcome, reason) => appendAudit({ ...auditEntry(event, outcome, reason), target: teammate }, event);

  const check = spawnSync('npm', ['run', 'check'], { cwd: projectDir, encoding: 'utf8', timeout: CHECK_TIMEOUT_MS });
  if (check.error) {
    audit('ok', `check did not run (${check.error.message}); idle allowed`);
    return;
  }

  if (check.status === 0) {
    delete state[teammate];
    save();
    audit('ok', null);
    return;
  }

  const blocks = state[teammate] ?? 0;
  if (blocks >= MAX_BLOCKS) {
    delete state[teammate];
    save();
    audit('ok', `check still red after ${MAX_BLOCKS} refusals; idle allowed so the teammate can report`);
    return;
  }

  state[teammate] = blocks + 1;
  save();
  audit('blocked', `npm run check is red (refusal ${blocks + 1} of ${MAX_BLOCKS})`);
  process.stderr.write(
    [
      `${teammate}: npm run check is red, so you can't go idle yet (refusal ${blocks + 1} of ${MAX_BLOCKS}).`,
      'Fix what fails in your own lane. If the failure is in another lane, message its owner instead of editing it.',
      `If it is still red after ${MAX_BLOCKS} tries, stop and report what you tried.`,
      '',
      lastLines(`${check.stdout}\n${check.stderr}`),
    ].join('\n'),
  );
  process.exitCode = 2;
}

try {
  main();
} catch {
  // Any error in this hook lets the teammate go idle: it must never trap one.
}
