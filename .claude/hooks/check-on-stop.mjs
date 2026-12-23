// Stop hook: lints and typechecks when code files have uncommitted changes.
// Exit code 2 sends the errors back to Claude; 0 lets the turn end.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const input = JSON.parse(readFileSync(0, 'utf8') || '{}');

// Already continuing because of this hook: do not loop on errors Claude
// could not fix.
if (input.stop_hook_active) process.exit(0);

const run = (command, args, cwd, env = process.env) =>
  spawnSync(command, args, { cwd, env, encoding: 'utf8', windowsHide: true });

// Resolve from the session's directory so git worktrees check themselves.
const start = input.cwd ?? process.cwd();
const root = run('git', ['rev-parse', '--show-toplevel'], start).stdout?.trim();
if (!root) process.exit(0);

const eslint = join(root, 'node_modules/eslint/bin/eslint.js');
const tsc = join(root, 'node_modules/typescript/bin/tsc');
if (!existsSync(eslint) || !existsSync(tsc)) process.exit(0);

// pnpm's own launcher sets this so ESLint can find the plugins that
// eslint-config-next depends on.
const env = {
  ...process.env,
  NODE_PATH: join(root, 'node_modules/.pnpm/node_modules'),
};

const lines = (args) =>
  (run('git', args, root).stdout ?? '').split('\0').filter(Boolean);
const changed = [
  ...lines(['diff', '--name-only', '-z', 'HEAD']),
  ...lines(['ls-files', '--others', '--exclude-standard', '-z']),
].filter((file) => /\.(tsx?|mjs|js)$/.test(file));
if (changed.length === 0) process.exit(0);

const existing = changed.filter((file) => existsSync(join(root, file)));
const checks = [['TypeScript', [tsc, '--noEmit', '--pretty', 'false']]];
if (existing.length > 0) {
  checks.unshift([
    'ESLint',
    [eslint, '--quiet', '--no-error-on-unmatched-pattern', '--', ...existing],
  ]);
}

const failures = [];
for (const [name, args] of checks) {
  const result = run(process.execPath, args, root, env);
  if (result.status !== 0) {
    const output = `${result.stdout ?? ''}${result.stderr ?? ''}`.trim();
    failures.push(`${name} failed:\n${output.slice(0, 4000)}`);
  }
}

if (failures.length > 0) {
  console.error(
    `${failures.join('\n\n')}\n\nFix the errors your changes caused. Report any that were there before.`
  );
  process.exit(2);
}
