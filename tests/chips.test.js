// The chip track: lesson data is complete, every file and output shown exists, the outputs are
// what the code really prints, and practice answers agree with a second way of working them out.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import katex from 'katex';
import { CHIP_LESSONS } from '../src/data/chips/lessons.js';
import { CHIP_PROBLEMS } from '../src/data/chips/problems.js';
import { DIAGRAMS } from '../src/data/chips/diagrams.js';
import { flatten } from '../src/data/blocks.js';
import { STAGES } from '../src/lib/levels.js';
import { checkAnswer } from '../src/lib/si.js';
import { minimise, parseLogic, showTerms, truthTable } from '../src/lib/logic.js';

const HDL = new URL('../hdl/', import.meta.url).pathname;

function* strings(v) {
  if (typeof v === 'string') yield v;
  else if (v && typeof v === 'object') for (const x of Object.values(v)) yield* strings(x);
}

const checkText = (s, where) => {
  assert.equal((s.match(/‹/g) || []).length, (s.match(/›/g) || []).length, `${where}: ${s}`);
  const text = s.replace(/‹[^›]*›/g, '');
  assert.doesNotMatch(text, /¦|\\`/, `${where}: ${s}`);
  assert.equal((text.match(/\$/g) || []).length % 2, 0, `${where}: odd $ in ${s}`);
  assert.equal((text.match(/\*\*/g) || []).length % 2, 0, `${where}: odd ** in ${s}`);
  for (const m of text.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' });
};

test('chip lessons are complete and bilingual', () => {
  const ids = CHIP_LESSONS.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...new Set(CHIP_LESSONS.map((l) => l.level))], STAGES);
  for (const l of CHIP_LESSONS) {
    const all = flatten(l.blocks);
    assert.ok(l.blocks.filter((b) => b.type === 'h').length >= 2, `${l.id}: too few sections`);
    assert.ok(l.quiz.length >= 5, `${l.id}: too few questions`);
    for (const b of all) {
      if (b.type === 'code') { assert.ok(existsSync(HDL + b.file), `${l.id}: ${b.file}`); continue; }
      if (b.type === 'run') { assert.ok(existsSync(`${HDL}out/${b.name}.txt`), `${l.id}: ${b.name}`); continue; }
      if (b.type === 'snip') continue;
      if (b.type === 'math') { b.lines.forEach((x) => katex.renderToString(x, { throwOnError: true, strict: 'ignore' })); continue; }
      if (b.type === 'table') b.rows.forEach((r) => assert.equal(r.length, b.head.length, `${l.id}: ragged table: ${JSON.stringify(r)}`));
      if (b.type === 'diagram') assert.ok(DIAGRAMS[b.name], `${l.id}: ${b.name}`);
      if (b.type === 'wave') {
        assert.ok(b.caption, `${l.id}: wave without caption`);
        for (const r of b.rows) {
          assert.equal(r.wave.length, b.rows[0].wave.length, `${l.id}: ${r.name}`);
          assert.match(r.wave, /^[p01xz=.]+$/, `${l.id}: ${r.name}`);
          assert.equal(r.labels.length, (r.wave.match(/=/g) || []).length, `${l.id}: labels of ${r.name}`);
        }
      }
      const { blocks, ...own } = b;
      if (b.type !== 'wave') for (const s of strings(own)) checkText(s, l.id);
      if (b.text) assert.ok(b.text.id && b.text.en, l.id);
    }
    for (const q of l.quiz) {
      for (const s of strings(q)) checkText(s, l.id);
      assert.equal(q.options.length, 4, `${l.id}: ${q.q.en}`);
      assert.equal(new Set(q.options.map((o) => o.en ?? o)).size, 4, `${l.id}: repeated option in ${q.q.en}`);
      assert.ok(q.q.id !== undefined && q.why.id && q.why.en, `${l.id}: ${q.q.en}`);
    }
  }
});

test('texts with two languages differ, so no translation was forgotten', () => {
  for (const l of CHIP_LESSONS) for (const b of flatten(l.blocks)) {
    if (['p', 'note'].includes(b.type)) assert.notEqual(b.text.id, b.text.en, `${l.id}: ${b.text.en}`);
  }
});

test('Verilog examples print what the lessons show', { skip: spawnSync('iverilog', ['-V']).error && 'iverilog is not installed' }, () => {
  const OUT = mkdtempSync(join(tmpdir(), 'hdl-'));
  for (const name of ['adder4', 'race', 'seqdet', 'gray', 'sync_fifo', 'async_fifo', 'uart', 'cpu_sum']) {
    const r = spawnSync('make', ['-s', '-C', HDL, name, `OUT=${OUT}`], { encoding: 'utf8' });
    assert.equal(r.status, 0, `${name}: ${r.stderr}`);
    const shown = readFileSync(`${HDL}out/${name}.txt`, 'utf8').trim().split('\n');
    const printed = r.stdout.trim().split('\n').filter((x) => !/\$finish|^make/.test(x));
    assert.deepEqual(printed.map((x) => x.trimEnd()), shown.map((x) => x.trimEnd()), name);
  }
});

// Each check works from `given` by simulation or counting, not with the generator's formula.
const range = (n) => Array.from({ length: n }, (_, i) => i);
const CHECKS = {
  twos: ({ n, x }) => -(((~x) & (2 ** n - 1)) + 1),
  wrap: ({ a, b }) => new Int8Array([a + b])[0],
  fmax: ({ cq, su, logic, skew }) => { let lo = 0; let hi = 100; for (let i = 0; i < 60; i++) { const t = (lo + hi) / 2; if (cq + logic <= t + skew - su) hi = t; else lo = t; } return 1e9 / hi; },
  hold: ({ cq, min, h, skew }) => { const arrives = cq + min; const until = skew + h; return (arrives - until) * 1e-12; },
  depth: ({ fw, fr, b }) => Math.max(...range(b).map((i) => i + 1 - Math.floor(((i + 1) * fr) / fw))),
  avg: ({ a, b }) => new Uint8Array([a + b])[0] >>> 1,
  gray: ({ x }) => range(64).find((g) => { let b = 0; for (let s = g; s; s >>= 1) b ^= s; return b === x; }),
  implies: ({ n, k }) => { const s = [0, 1].flatMap((m) => range(2 ** n).map((d) => [m, d])).filter(([m, d]) => m !== 0 || d < k); return (100 * s.filter(([m]) => m === 0).length) / s.length; },
  dist: ({ n, a, b, each }) => { const ws = range(n).map(() => (each ? a : a / n)); return (100 * b) / ws.reduce((x, y) => x + y, b); },
  coupon: ({ n }) => { let e = 0; for (let missing = n; missing > 0; missing--) e += n / missing; return e; },
  cross: ({ a, b, c }) => range(a).flatMap((x) => range(b).flatMap(() => range(c).filter((z) => !(x === 0 && z === 0)))).length,
  baud: ({ clk, baud }) => range(20000).reduce((best, d) => (Math.abs(d * baud - clk * 1e6) < Math.abs(best * baud - clk * 1e6) ? d : best), 0),
  imm: ({ word }) => (word | 0) >> 20,
  cpi: ({ lu, br, p, f0, f1 }) => (100 / f0) / ((100 + lu + br * p) / f1),
};

test('chip practice answers agree with a second method', () => {
  let seed = 7;
  const rng = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  for (const g of CHIP_PROBLEMS) {
    assert.ok(STAGES.includes(g.level) && CHIP_LESSONS.some((l) => l.id === g.lesson), g.id);
    for (let i = 0; i < 150; i++) {
      const q = g.make(rng);
      const want = CHECKS[g.id](q.given);
      assert.ok(Math.abs(q.answer - want) <= 1e-9 * Math.max(1e-12, Math.abs(want)) || q.answer === want, `${g.id}: ${q.answer} vs ${want}`);
      assert.equal(checkAnswer(String(q.answer), q.answer, q.tol), 'right', g.id);
      for (const s of strings([q.ask, q.steps])) checkText(s, g.id);
    }
  }
});

test('logic lab: parsing, truth tables and shortest forms', () => {
  const table = (s) => { const { f, vars } = parseLogic(s); return truthTable(f, vars); };
  assert.deepEqual(table('a & b'), [0, 0, 0, 1]);
  assert.deepEqual(table('a | b & c'), table('a | (b & c)'));
  assert.deepEqual(table("a' ^ b"), table('~(a ^ b)'));
  assert.deepEqual(table('(a & b) | c & (a ^ b)'), table('(a & b) | c & (a | b)'));
  for (const [bad, code] of [['a &', 'end'], ['(a | b', 'paren'], ['a b', 'token'], ['', 'end'], ['a ? b', 'token']]) {
    assert.throws(() => parseLogic(bad), (e) => e.code === code, bad);
  }
  const V = ['a', 'b', 'c'];
  const short = (t) => showTerms(minimise(t), V);
  assert.equal(short(table('(a & b) | (~a & c) | (b & c)')).split('|').length, 2); // the consensus term goes
  assert.equal(short(Array(8).fill(1)), '1');
  assert.equal(short(Array(8).fill(0)), '0');
  // Every function of three variables: the short form computes the same table.
  for (let n = 0; n < 256; n++) {
    const t = range(8).map((i) => (n >> i) & 1);
    const { f } = parseLogic(short(t));
    assert.deepEqual(truthTable(f, V), t, String(n));
  }
});
