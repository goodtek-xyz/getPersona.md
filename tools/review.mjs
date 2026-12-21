// Offline. Accept only a reviewed brief and explicit host observations. No Git, network or tool execution.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

export function packet({ goal, constraints, revision, base, checks }) {
  for (const field of [goal, constraints, checks])
    assert(typeof field === 'string' && field.trim());
  for (const ref of [revision, base])
    assert(/^(?:[\da-f]{40}|[\da-f]{64})$/.test(ref));
  return {
    goal,
    constraints,
    base,
    revision,
    checks,
    access:
      'Read only. Run tests on a disposable copy. No external writes. Record a verdict before reading author conclusions.',
  };
}

export function classify(input) {
  if (input.mode === 'self') return 'self';
  if (
    input.history === 'inherited' ||
    input.exposed === true ||
    input.mode === 'resume'
  )
    return 'shared';
  // A self-description from a model cannot serve as a host observation.
  if (
    input.mode !== 'new' ||
    input.history !== 'fresh' ||
    input.exposed !== false ||
    input.scopeVerified !== true ||
    input.readOnly !== true ||
    input.hostEvidence !== true ||
    !input.revision ||
    input.revision !== input.reviewed ||
    input.firstVerdict !== true
  )
    return 'unknown';
  return 'separate-context';
}

export function totals(calls) {
  const seen = new Set();
  let prompt = 0,
    completion = 0,
    unknown = 0;
  for (const call of calls) {
    assert(typeof call.id === 'string' && call.id && !seen.has(call.id));
    seen.add(call.id);
    if (call.aggregate === true) continue;
    const u = call.usage;
    if (
      !u ||
      ![u.promptTokens, u.completionTokens].every(
        (x) => Number.isSafeInteger(x) && x >= 0,
      )
    ) {
      unknown++;
      continue;
    }
    prompt += u.promptTokens;
    completion += u.completionTokens;
  }
  return {
    prompt,
    completion,
    unknown,
    total: unknown ? null : prompt + completion,
  };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [action, path] = process.argv.slice(2);
  assert(['packet', 'classify', 'totals'].includes(action));
  console.log(
    JSON.stringify(
      { packet, classify, totals }[action](
        JSON.parse(readFileSync(path, 'utf8')),
      ),
      null,
      2,
    ),
  );
}
