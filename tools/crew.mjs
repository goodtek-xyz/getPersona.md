// Run from a reviewed Git checkout. The target is always the current directory.
import { execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import {
  lstatSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  renameSync,
  unlinkSync,
  mkdtempSync,
  chmodSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const [crew, pin, action = 'preview', backup] = process.argv.slice(2);
assert(
  ['vibe-crew', 'blog-author'].includes(crew) && /^[a-f0-9]{40}$/.test(pin),
);
assert(['preview', 'apply', 'undo', 'remove'].includes(action));
const home = dirname(dirname(fileURLToPath(import.meta.url)));
const git = (...args) =>
  execFileSync('git', ['-C', home, ...args], { encoding: 'utf8' });
assert.equal(git('rev-parse', 'HEAD').trim(), pin, 'Verify checkout first');
const here = process.cwd();
assert.notEqual(here, home);
const sha = (s) =>
  s == null ? null : createHash('sha256').update(s).digest('hex');
const prefix = '.personas/' + crew + '/';
const source = 'roles/' + crew + '/';
const origin =
  'catalog: https://github.com/goodtek-xyz/getPersona.md\npath: roles/' +
  crew +
  '\ncommit: ';
const names = git('ls-tree', '-r', '--name-only', pin, source)
  .trim()
  .split('\n')
  .map((s) => s.slice(source.length))
  .filter(
    (n) =>
      n.endsWith('/PERSONA.md') ||
      /^templates\/[A-Z]+\.md$/.test(n) ||
      [
        'AGENTS.section.md',
        'README.md',
        'CHANGELOG.md',
        'korean-style.md',
      ].includes(n),
  );
assert.equal(
  names.filter((x) => x.endsWith('/PERSONA.md')).length,
  crew === 'vibe-crew' ? 9 : 12,
);
const expected = new Map(
  names.map((n) => [prefix + n, git('show', pin + ':' + source + n)]),
);
expected.set(
  prefix + 'SOURCE',
  origin + pin + '\nlicense: CC-BY-4.0 (see each PERSONA.md)\n',
);
const allow = new Set([...expected.keys(), 'AGENTS.md']);
function read(path) {
  const parts = path.split('/');
  let file = here;
  for (const [i, part] of parts.entries()) {
    assert(/^[.\w-]+$/.test(part) && !['.', '..'].includes(part));
    file = join(file, part);
    const st = lstatSync(file, { throwIfNoEntry: false });
    if (!st) return null;
    assert(
      !st.isSymbolicLink() &&
        (i === parts.length - 1
          ? st.isFile() && st.nlink === 1
          : st.isDirectory()),
      'Unsafe path ' + path,
    );
  }
  const raw = readFileSync(file);
  assert(Buffer.from(raw.toString()).equals(raw), 'Expected UTF-8');
  return raw.toString();
}
const plan = [];
function change(path, after) {
  assert(allow.has(path));
  const before = read(path);
  if (before !== after) plan.push({ path, before, after });
}
function write(path, s) {
  if (s === null) {
    unlinkSync(path);
    return;
  }
  mkdirSync(dirname(path), { recursive: true });
  const tmp = path + '.' + randomUUID();
  const mode = lstatSync(path, { throwIfNoEntry: false })?.mode ?? 0o644;
  try {
    writeFileSync(tmp, s, { flag: 'wx', mode: 0o600 });
    chmodSync(tmp, mode & 0o777);
    renameSync(tmp, path);
  } finally {
    if (lstatSync(tmp, { throwIfNoEntry: false })) unlinkSync(tmp);
  }
}
if (action === 'undo') {
  const history = JSON.parse(readFileSync(resolve(backup), 'utf8'));
  assert(history.crew === crew && history.pin === pin && history.root === here);
  for (const item of history.items) {
    assert(allow.has(item.path));
    const value = read(item.path);
    assert(typeof item.before === 'string' || item.before === null);
    if (value === item.before) continue;
    assert.equal(
      sha(value),
      item.hash,
      'Subsequent change, review ' + item.path,
    );
    change(item.path, item.before);
  }
} else {
  if (crew === 'vibe-crew') {
    assert(
      !lstatSync('.personas/vibe-coding', { throwIfNoEntry: false }),
      'Review legacy folder',
    );
  }
  const agents = read('AGENTS.md');
  const txt = agents ?? '';
  const block = expected.get(prefix + 'AGENTS.section.md');
  const existing = read(prefix + 'AGENTS.section.md');
  const seen =
    txt.match(
      new RegExp(
        'getpersona\\s*:\\s*' +
          (crew === 'vibe-crew' ? 'vibe-(crew|coding)' : crew),
        'gi',
      ),
    ) ?? [];
  // Every stock release that can be upgraded. A match needs all its files.
  const old = [
    JSON.parse(git('show', pin + ':tools/previous.json'))[crew],
  ]
    .flat()
    .find((r) => !!existing && sha(existing) === r['AGENTS.section.md']);
  const known = !!old;
  const has =
    !!existing &&
    ('\n' + txt + '\n').includes('\n' + existing) &&
    seen.length === 2;
  const outside = has ? txt.replace(existing, '') : txt;
  assert(
    ((!seen.length && !existing) || has) &&
      !outside.includes(prefix) &&
      !(crew === 'vibe-crew' && outside.includes('.personas/vibe-coding/')),
    'Review existing AGENTS.md before installing',
  );
  assert(
    !existing || existing === block || known,
    'Locally modified instructions',
  );
  const claude = read('CLAUDE.md') ?? '';
  assert(
    !/every session starts|before any Edit|claude-orchestrator/i.test(claude) &&
      !claude.includes(prefix) &&
      (claude.match(/^\s*@(?:\.\/)?AGENTS\.md\s*$/gm) ?? []).length <= 1,
    'Review conflicting CLAUDE.md',
  );
  const cursor = read(
    '.cursor/rules/' +
      (crew === 'vibe-crew' ? 'vibe-crew' : 'blog-author-crew') +
      '.mdc',
  );
  assert(
    !cursor || !/alwaysApply:\s*true|every session starts/i.test(cursor),
    'Review old Cursor rule',
  );
  for (const [path, value] of expected) {
    const prev = read(path);
    assert(
      (prev === null || existing) &&
        (prev === null ||
          prev === value ||
          (known && sha(prev) === old[path.slice(prefix.length)])),
      'Review changes to ' + path,
    );
    if (action === 'remove')
      assert(prev === value && has, 'Only remove a complete matching release');
    change(path, action === 'remove' ? null : value);
  }
  const next = has
    ? txt.replace(existing, action === 'remove' ? '' : block)
    : txt + (txt ? '\n\n' : '') + block;
  change('AGENTS.md', next || null);
}
console.log(
  JSON.stringify({
    action,
    crew,
    pin,
    changes: plan.map(({ path, before, after }) => ({
      path,
      from: sha(before),
      to: sha(after),
    })),
  }),
);
if (action !== 'preview' && plan.length) {
  const location = join(
    mkdtempSync(join(tmpdir(), 'crew-rollback-')),
    'undo.json',
  );
  writeFileSync(
    location,
    JSON.stringify({
      root: here,
      crew,
      pin,
      items: plan.map(({ path, before, after }) => ({
        path,
        before,
        hash: sha(after),
      })),
    }),
    { mode: 0o600 },
  );
  console.log('Backup', location);
  const done = [];
  try {
    for (const step of plan) {
      assert(read(step.path) === step.before, 'Concurrent change');
      write(step.path, step.after);
      done.push(step);
      assert(read(step.path) === step.after, 'Verification failed');
    }
  } catch (error) {
    for (const step of done.reverse())
      if (read(step.path) === step.after) write(step.path, step.before);
    throw error;
  }
}
