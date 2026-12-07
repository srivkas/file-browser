// In its own file so these tests, which each start npm, run in parallel with the other hook tests.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';

const IDLE = join(import.meta.dirname, 'teammate-idle-check.mjs');

// Each test gets a tiny project whose check passes or fails by CHECK_EXIT.
let projectDir = '';
beforeEach(() => {
  projectDir = mkdtempSync(join(tmpdir(), 'idle-'));
  const check = "node -e \"console.error('FAIL reading time'); process.exit(Number(process.env.CHECK_EXIT ?? 0))\"";
  writeFileSync(join(projectDir, 'package.json'), JSON.stringify({ name: 'sample', scripts: { check } }));
});
afterEach(() => {
  rmSync(projectDir, { recursive: true, force: true });
});

// Runs the hook the way Claude Code does when a teammate tries to go idle.
function idle(teammate: string, env: Record<string, string> = {}) {
  const run = spawnSync('node', [IDLE], {
    input: JSON.stringify({ session_id: 's1', hook_event_name: 'TeammateIdle', teammate_name: teammate }),
    encoding: 'utf8',
    env: { ...process.env, CLAUDE_PROJECT_DIR: projectDir, ...env },
  });
  return { status: run.status, stdout: run.stdout, stderr: run.stderr };
}

function auditLines() {
  return readFileSync(join(projectDir, 'logs', 'agent-audit.jsonl'), 'utf8')
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));
}

const red = { CHECK_EXIT: '1' };

test('a green check lets the teammate go idle without a word', () => {
  expect(idle('ui-dev')).toEqual({ status: 0, stdout: '', stderr: '' });
  expect(auditLines()).toMatchObject([{ event: 'TeammateIdle', target: 'ui-dev', outcome: 'ok' }]);
});

test('a red check keeps the teammate working with the failure, twice, then lets it go idle', () => {
  const first = idle('ui-dev', red);
  expect(first.status).toBe(2);
  expect(first.stderr).toContain('ui-dev: npm run check is red');
  expect(first.stderr).toContain('FAIL reading time');
  expect(idle('ui-dev', red).status).toBe(2);
  expect(idle('ui-dev', red).status).toBe(0);
  expect(auditLines().map((line) => line.outcome)).toEqual(['blocked', 'blocked', 'ok']);
});

test('each teammate has its own count of refusals', () => {
  expect(idle('lib-dev', red).status).toBe(2);
  expect(idle('lib-dev', red).status).toBe(2);
  expect(idle('ui-dev', red).status).toBe(2);
  expect(auditLines().map((line) => line.target)).toEqual(['lib-dev', 'lib-dev', 'ui-dev']);
});

test('a green check resets the count', () => {
  expect(idle('ui-dev', red).status).toBe(2);
  expect(idle('ui-dev').status).toBe(0);
  expect(idle('ui-dev', red).status).toBe(2);
  expect(idle('ui-dev', red).status).toBe(2);
});
