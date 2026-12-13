import test from 'node:test';
import assert from 'node:assert/strict';
import { aggregate, compile } from '../src/index.mjs';
test('candidate criteria and UTF-16 offsets share matching order', () => {
  const [field] = compile({ fields: { ref: { kind: 'candidate', candidate_pattern: 'ID-[0-9]+', description: 'ref' } } }, '🙂 ID-13 ID-13');
  assert.deepEqual(field.criteria, ['ID-13', 'ID-13']);
  assert.deepEqual(field.candidates.map(item => [item.start,item.end]), [[3,8],[9,14]]);
});
test('ties retain the first max-probability observation', () => {
  const first = { value: 'first', probability: 0.9 };
  assert.equal(aggregate([{ value: 'lower', probability: 0.5 }, first, { value: 'tie', probability: 0.9 }], 'max_probability'), first);
});
