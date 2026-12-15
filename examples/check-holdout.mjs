// With Node.js, verify the saved prompts and count exact name matches offline.
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const hash = (text) => createHash('sha256').update(text).digest('hex');
const study = JSON.parse(await read('public-context.json'));
const panel = JSON.parse(await read('relationship-holdout.json'));
const raw = await read('../public/yoo-variety/PERSONA.md');
const live = study.systemTemplate.replace('{{PERSONA.md}}', () => raw);
assert.equal(hash(live), panel.liveHash);
const full = live.replace(' 짧은 연주가 여러 사람의 작업이 된 얘기라면 누가 이어받았는지 살린다.', '');
assert.notEqual(full, live);
assert.equal(hash(full), panel.neutralHash);
assert.equal(panel.runs.length, panel.questions.length * panel.rounds * 2);
const prompts = [];
const names = panel.questions.flatMap(([, , expected]) => expected);
for (const [id, question, expected] of panel.questions) {
  assert.equal(study.questionEditing.edited['panel.' + id], question);
  const without = full.replace(/^- relationship: .*\n/gm, (line) =>
    !expected.length || expected.some((name) => line.includes(name)) ? '' : line,
  );
  assert.equal(full.split('\n').length - without.split('\n').length, expected.length ? 1 : 3);
  prompts.push({ id, question, full, without });
  for (const [side, prompt] of Object.entries({ without, full })) {
    const rows = panel.runs.filter((row) => row.id === id && row.side === side);
    assert.equal(rows.length, panel.rounds);
    let count = 0;
    for (const [i, row] of rows.entries()) {
      assert.equal(row.round, i + 1);
      assert.equal(hash(prompt), row.hash);
      assert(row.text.trim());
      count += Number(expected.length
        ? expected.every((name) => row.text.includes(name))
        : names.some((name) => row.text.includes(name)));
    }
    if (!process.argv.includes('--print')) {
      console.log(id, side, expected.length ? 'all target names' : 'any target name', count, '/', rows.length);
    }
  }
}
if (process.argv.includes('--print')) console.log(JSON.stringify(prompts));
