import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import {
  mkdtempSync,
  symlinkSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  rmSync,
} from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const script = fileURLToPath(new URL('./crew.mjs', import.meta.url));
const pin = execFileSync('git', ['rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();
const v = 'vibe-crew',
  b = 'blog-author';
function project(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'crew-test-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const file = (p) => join(cwd, p);
  const run = (crew, ...args) =>
    execFileSync(process.execPath, [script, crew, pin, ...args], {
      cwd,
      encoding: 'utf8',
      stdio: 'pipe',
    });
  return { file, run };
}
for (const [one, two] of [
  [v, b],
  [b, v],
])
  test('install both, first ' + one, (t) => {
    const { run, file } = project(t);
    const p = file('AGENTS.md');
    writeFileSync(p, 'Project rule');
    run(one);
    assert.equal(readFileSync(p, 'utf8'), 'Project rule');
    const undo = run(one, 'apply').split('Backup ')[1].trim();
    assert.deepEqual(JSON.parse(run(one, 'apply')).changes, []);
    run(two, 'apply');
    const text = readFileSync(p, 'utf8');
    assert.ok(text.startsWith('Project rule'));
    assert.doesNotMatch(text, /every session starts|alwaysApply/i);
    assert.match(text, /Only for blog writing/);
    assert.throws(() => run(one, 'undo', undo));
    const u2 = run(two, 'remove').split('Backup ')[1].trim();
    assert.ok(!existsSync(file('.personas/' + two + '/SOURCE')));
    run(two, 'undo', u2);
    assert.equal(readFileSync(p, 'utf8'), text);
    writeFileSync(file('.personas/' + one + '/README.md'), 'custom');
    assert.throws(() => run(one, 'apply'));
  });
test('undo first install and protect symlinks and legacy rules', (t) => {
  const { run, file } = project(t);
  const undo = run(v, 'apply').split('Backup ')[1].trim();
  run(v, 'undo', undo);
  assert(!existsSync(file('AGENTS.md')));
  symlinkSync(file('other'), file('AGENTS.md'));
  assert.throws(() => run(v, 'apply'));
  mkdirSync(file('.cursor/rules'), { recursive: true });
  rmSync(file('AGENTS.md'));
  writeFileSync(
    file('.cursor/rules/blog-author-crew.mdc'),
    'alwaysApply: true',
  );
  assert.throws(() => run(b, 'apply'));
  assert(!existsSync(file('AGENTS.md')));
});
test('install templates and upgrade each stock release', (t) => {
  const home = join(script, '..', '..');
  const show = (rev, path) =>
    execFileSync('git', ['-C', home, 'show', rev + ':' + path], {
      encoding: 'utf8',
    });
  for (const rev of [
    '1d46d7ab7d0c95fe5cb71118163397ca85e3c142',
    '10850e03fc06a978a693a742d6dfc5f967cbbe13',
  ]) {
    const { run, file } = project(t);
    const names = execFileSync(
      'git',
      ['-C', home, 'ls-tree', '-r', '--name-only', rev, 'roles/vibe-crew/'],
      { encoding: 'utf8' },
    )
      .trim()
      .split('\n');
    for (const n of names) {
      const target = file(n.replace('roles/', '.personas/'));
      mkdirSync(join(target, '..'), { recursive: true });
      writeFileSync(target, show(rev, n));
    }
    writeFileSync(
      file('AGENTS.md'),
      'Project rule\n\n' + show(rev, 'roles/vibe-crew/AGENTS.section.md'),
    );
    run(v, 'apply');
    for (const n of ['DESIGN', 'LAYOUT', 'UI', 'UX'])
      assert.ok(existsSync(file('.personas/vibe-crew/templates/' + n + '.md')));
    assert.ok(!existsSync(file('docs/design')));
    assert.match(readFileSync(file('AGENTS.md'), 'utf8'), /^Project rule/);
    assert.deepEqual(JSON.parse(run(v)).changes, []);
  }
});
test('converted line endings are reported, not overwritten', (t) => {
  const { run, file } = project(t);
  run(v, 'apply');
  const p = file('.personas/vibe-crew/ux/PERSONA.md');
  const crlf = readFileSync(p, 'utf8').replaceAll('\n', '\r\n');
  writeFileSync(p, crlf);
  assert.throws(() => run(v, 'apply'), /Review changes to/);
  assert.equal(readFileSync(p, 'utf8'), crlf);
});
