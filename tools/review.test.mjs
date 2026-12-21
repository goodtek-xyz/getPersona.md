import { test } from 'node:test';
import assert from 'node:assert/strict';
import { packet, classify, totals } from './review.mjs';
test('no inherited verdict, no false independence', () => {
  const revision = 'a'.repeat(40);
  const brief = packet({
    goal: 'inspect retries',
    constraints: 'offline',
    revision,
    base: 'b'.repeat(40),
    checks: 'duplicate and distinct',
    history: ['marker-631'],
    authorVerdict: 'marker-631',
  });
  assert(!JSON.stringify(brief).includes('marker-631'));
  const obs = {
    revision,
    reviewed: revision,
    mode: 'new',
    history: 'fresh',
    exposed: false,
    scopeVerified: true,
    readOnly: true,
    hostEvidence: true,
    firstVerdict: true,
  };
  assert.equal(classify(obs), 'separate-context');
  for (const key of Object.keys(obs))
    assert.notEqual(classify({ ...obs, [key]: undefined }), 'separate-context');
  for (const [patch, expected] of [
    [{ mode: 'resume' }, 'shared'],
    [{ history: 'inherited' }, 'shared'],
    [{ mode: 'self' }, 'self'],
    [{ exposed: true }, 'shared'],
    [{ reviewed: 'b'.repeat(40) }, 'unknown'],
  ])
    assert.equal(classify({ ...obs, ...patch }), expected);
});
test('count retries once and preserve missing usage', () => {
  const usage = {
    promptTokens: 10,
    completionTokens: 5,
    cachedTokens: 9,
    reasoningTokens: 3,
  };
  assert.equal(
    totals([
      { id: 'parent', aggregate: true, usage },
      { id: 'failed', usage },
      { id: 'retry', usage },
    ]).total,
    30,
  );
  assert.equal(totals([{ id: 'unknown' }]).total, null);
  assert.throws(() => totals([{ id: 'a' }, { id: 'a' }]));
});
