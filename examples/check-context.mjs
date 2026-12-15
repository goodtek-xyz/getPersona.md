// No network or dependencies. Prints public, synthetic material only on request.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const hash = (text) => createHash('sha256').update(text).digest('hex');
const study = JSON.parse(await read('public-context.json'));
const raw = await read('../public/yoo-variety/PERSONA.md');
assert.equal(hash(raw), study.contractSha256);
for (const row of study.cases) {
  assert.equal(study.questionEditing.edited['study.' + row.id], row.question);
}
const assemble = (text) => study.systemTemplate.replace('{{PERSONA.md}}', () => text);
const full = assemble(raw);
const without = assemble(raw.replace(/^- relationship: .*\n/gm, ''));
assert.notEqual(full, without);
assert.equal(hash(full), study.fullHash);
assert.equal(hash(without), study.withoutHash);
assert.equal(full.replace(/^- relationship: .*\n/gm, ''), without);
if (process.argv.includes('--print')) {
  console.log(JSON.stringify({ full, without, questions: study.cases.map((item) => item.question) }));
} else {
  console.log('Contract and both system prompts match the recorded inputs.');
}
