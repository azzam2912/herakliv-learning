// Links between lessons point to lessons that exist.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CIRCUIT_LESSONS } from '../src/data/circuits/lessons.js';
import { ELECTRONIC_LESSONS } from '../src/data/electronics/lessons.js';
import { CHIP_LESSONS } from '../src/data/chips/lessons.js';
import { MATH_LESSONS } from '../src/data/math/lessons.js';
import { NIHONGO_LESSONS } from '../src/data/nihongo/lessons.js';
import { PHYSICS_LESSONS } from '../src/data/physics/lessons.js';
import { QUANTUM_LESSONS } from '../src/data/quantum/lessons.js';
import { SIGNAL_LESSONS } from '../src/data/signals/lessons.js';

const TRACKS = { circuits: CIRCUIT_LESSONS, chips: CHIP_LESSONS, electronics: ELECTRONIC_LESSONS, math: MATH_LESSONS, nihongo: NIHONGO_LESSONS, physics: PHYSICS_LESSONS, quantum: QUANTUM_LESSONS, signals: SIGNAL_LESSONS };

test('links between lessons point to lessons that exist', () => {
  let n = 0;
  for (const [track, lessons] of Object.entries(TRACKS)) for (const l of lessons) {
    for (const [link, to, id] of JSON.stringify(l).matchAll(/#\/(\w+)\/lessons\/([\w-]+)/g)) { n++; assert.ok(TRACKS[to]?.some((x) => x.id === id), `${track} ${l.id}: ${link}`); }
  }
  assert.ok(n > 20, String(n));
});
