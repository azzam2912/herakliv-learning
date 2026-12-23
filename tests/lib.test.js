import test from 'node:test';
import assert from 'node:assert/strict';
import { parseSI, formatSI, checkAnswer } from '../src/lib/si.js';
import { parseNetlist, solve, abs, topology } from '../src/lib/mna.js';
import { review, buildQueue, cleanCards } from '../src/lib/srs.js';
import { BASIC, VOICED, COMBO, isReading, toKatakana, toHiragana } from '../src/lib/kana.js';
import { parseRuby, reading, plain } from '../src/lib/ruby.js';

const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} vs ${b}`);

test('parseSI reads prefixes, units, commas and exponents', () => {
  const cases = { '2.2k': 2200, '4,7 mA': 0.0047, '100n': 1e-7, '3meg': 3e6, '3M': 3e6, '5 m': 0.005, '10 µF': 1e-5, '−2 V': -2, '1e3': 1000, '.5': 0.5, '12 Ω': 12, '3 kΩ': 3000, '50 Hz': 50 };
  for (const [text, v] of Object.entries(cases)) near(parseSI(text), v, 1e-12);
  for (const bad of ['', 'abc', '2k2k', '1.2.3', '5 x']) assert.ok(Number.isNaN(parseSI(bad)), bad);
});

test('formatSI picks a readable prefix', () => {
  assert.equal(formatSI(0.0047, 'A'), '4.7 mA');
  assert.equal(formatSI(2200, 'Ω'), '2.2 kΩ');
  assert.equal(formatSI(0, 'V'), '0 V');
  assert.equal(formatSI(-5, 'V'), '−5 V');
  assert.equal(formatSI(999.96, 'V'), '1 kV');
  assert.equal(formatSI(12, 'V'), '12 V');
});

test('checkAnswer explains the usual slips', () => {
  assert.equal(checkAnswer('2.01k', 2000), 'right');
  assert.equal(checkAnswer('2', 2000), 'prefix');
  assert.equal(checkAnswer('-2k', 2000), 'sign');
  assert.equal(checkAnswer('3k', 2000), 'wrong');
  assert.equal(checkAnswer('hm', 2000), 'unreadable');
});

test('solver: failure cases', () => {
  const run = (t) => solve(parseNetlist(t).elements).error;
  assert.equal(run(''), 'empty');
  assert.equal(run('V1 a b 5\nR1 a b 1'), 'ground');
  assert.equal(run('V1 a 0 5\nR1 b c 1'), 'singular'); // floating part
  assert.equal(run('V1 a 0 5\nV2 a 0 6'), 'singular'); // conflicting sources
  assert.equal(run('V1 a 0 5\nR1 a b 1k\nC1 b c 1u\nR2 c 0 1k'), undefined);
  assert.equal(run('V1 a 0 5\nC1 a b 1u\nC2 b 0 1u'), 'singular'); // DC-floating node
});

test('solver: large value range, inductor as DC short, VCVS', () => {
  const r = solve(parseNetlist('V1 a 0 1\nR1 a b 10M\nR2 b 0 0.001').elements);
  near(r.nodes.b.re * 1e10, 1);
  near(solve(parseNetlist('V1 a 0 10\nL1 a b 1m\nR1 b 0 5').elements).currents.L1.re, 2);
  near(solve(parseNetlist('V1 a 0 2\nR1 a 0 1k\nE1 o 0 a 0 5\nR2 o 0 1k').elements).nodes.o.re, 10);
});

test('solver: absorbed power sums to zero', () => {
  const r = solve(parseNetlist('V1 s 0 12\nR1 s A 2\nR2 A 0 4\nR3 A B 2\nR4 B 0 1\nI1 0 B 1.5').elements);
  near(Object.values(r.power).reduce((a, b) => a + b, 0), 0, 1e-9);
});

test('parseNetlist reports bad lines', () => {
  const codes = parseNetlist('* comment\nR1 a 0 1k ; ok\nR1 a 0 2k\nX1 a 0 1\nR2 a 0\nR3 a 0 zz\nR4 a 0 -5').errors.map((e) => `${e.line}:${e.code}`);
  assert.deepEqual(codes, ['3:duplicate', '4:kind', '5:short', '6:value', '7:positive']);
  const a = parseNetlist('R1 a 0 1\nV1 a 0 2').elements;
  const b = parseNetlist('V1 a gnd 9\nR1 a 0 7').elements;
  assert.equal(topology(a), topology(b));
});

test('srs: intervals grow, "again" resets, queue respects the daily limit', () => {
  let c = review(undefined, 'good', 100);
  assert.equal(c.due, 101);
  c = review(c, 'good', 101); assert.equal(c.due, 107);
  c = review(c, 'good', 107); assert.ok(c.due > 115);
  const lapsed = review(c, 'again', 120);
  assert.equal(lapsed.due, 120); assert.equal(lapsed.reps, 0); assert.equal(lapsed.first, 100);
  let hard = c; for (let i = 0; i < 20; i++) hard = review(hard, 'again', 200);
  assert.ok(hard.ef >= 1.3);
  const ids = ['a', 'b', 'c', 'd'];
  const q = buildQueue(ids, { a: { ...c, due: 5, first: 1 }, b: { ...c, due: 99, first: 10 } }, 10, 2);
  assert.deepEqual(q, { due: ['a'], fresh: ['c'] }); // b was introduced today, so one new slot is left
});

test('srs: import drops malformed cards', () => {
  const good = { ef: 2.5, days: 1, reps: 1, due: 3, first: 1 };
  assert.deepEqual(cleanCards({ x: { ...good, extra: 1 }, y: { ef: 'a' }, z: null }), { x: good });
  assert.deepEqual(cleanCards('nope'), {});
});

test('kana tables and typed readings', () => {
  const all = (t) => t.flatMap((r) => r.cells.filter(Boolean));
  assert.equal(all(BASIC).length, 46);
  assert.equal(all(VOICED).length, 25);
  assert.equal(all(COMBO).length, 33);
  const k = (h) => all([...BASIC, ...VOICED, ...COMBO]).find((c) => c.h === h);
  for (const [h, typed] of [['し', 'si'], ['し', ' SHI '], ['ふ', 'hu'], ['を', 'wo'], ['を', 'o'], ['ぢ', 'di'], ['じ', 'zi'], ['ん', 'n']]) assert.ok(isReading(k(h), typed), h + typed);
  assert.ok(!isReading(k('お'), 'wo'));
  assert.ok(!isReading(k('し'), 'chi'));
  assert.equal(toKatakana('きゃ'), 'キャ');
  assert.equal(toHiragana('コーヒー'), 'こーひー');
});

test('ruby markup', () => {
  assert.deepEqual(parseRuby('お{水|みず}を'), [{ base: 'お' }, { base: '水', rt: 'みず' }, { base: 'を' }]);
  assert.equal(reading('お{水|みず}を'), 'おみずを');
  assert.equal(plain('お{水|みず}を'), 'お水を');
});
