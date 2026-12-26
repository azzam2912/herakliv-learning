// The learning order on the home page covers every level once, and never needs something that comes later.
import test from 'node:test';
import assert from 'node:assert/strict';
import { JAPANESE, PATH } from '../src/data/path.js';
import { levelsOf } from '../src/lib/levels.js';

const TRACKS = ['/nihongo', '/circuits', '/electronics', '/signals', '/math', '/physics', '/quantum', '/chips'];

test('the learning order covers every level of every track once', () => {
  const all = [...PATH, JAPANESE].flatMap((s) => s.courses).flatMap((c) => c.levels.map((l) => `${c.track} ${l}`));
  assert.deepEqual([...all].sort(), TRACKS.flatMap((t) => levelsOf(t).map((l) => `${t} ${l}`)).sort());
});

test('a course only needs courses before it', () => {
  const seen = new Set();
  for (const c of [...PATH, JAPANESE].flatMap((s) => s.courses)) { for (const n of c.needs) assert.ok(seen.has(n), `${c.id} needs ${n}`); seen.add(c.id); }
});
