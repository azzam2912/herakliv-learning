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
import { CHIP_EXAM_TOPICS } from '../src/data/chips/exams.js';
import { LAB_GRAPHS } from '../src/data/chips/graphs-lb.js';
import { HARD_GRAPHS } from '../src/data/chips/graphs-dh.js';
import { SOC_GRAPHS } from '../src/data/chips/graphs-sk.js';
import { FINAL_GRAPHS } from '../src/data/chips/graphs-pa.js';
import { ARCH_GRAPHS } from '../src/data/chips/graphs-ak.js';
import { MODERN_GRAPHS } from '../src/data/chips/graphs-al.js';
import { STRUCT_GRAPHS } from '../src/data/chips/graphs-st.js';
import { C_GRAPHS } from '../src/data/chips/graphs-ca.js';
import { DIAGRAMS } from '../src/data/chips/diagrams.js';
import { flatten } from '../src/data/blocks.js';
import { STAGES } from '../src/lib/levels.js';
import { checkAnswer } from '../src/lib/si.js';
import { LAB_AGAIN, LAB_SECOND } from './lab.js';
import { HARD_AGAIN, HARD_SECOND } from './hard.js';
import { SOC_AGAIN, SOC_SECOND } from './soc.js';
import { FINAL_AGAIN, FINAL_SECOND } from './final.js';
import { ARCH_AGAIN, ARCH_SECOND } from './arch.js';
import { MODERN_AGAIN, MODERN_SECOND } from './modern.js';
import { STRUCT_AGAIN, STRUCT_SECOND } from './struct.js';
import { C_AGAIN, C_SECOND } from './clang.js';
import { checkExams, checkGraphs, checkLessons, checkProblems } from './track.js';
import { minimise, parseLogic, showTerms, truthTable } from '../src/lib/logic.js';

const HDL = new URL('../hdl/', import.meta.url).pathname;
const BUNDLED = new RegExp(`\\.(${readFileSync(new URL('../src/components/Hdl.jsx', import.meta.url), 'utf8').match(/hdl\/\*\*\/\*\.\{([\w,]+)\}/)[1].replaceAll(',', '|')})$`); // files the site can show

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
      if (b.type === 'code') { assert.ok(existsSync(HDL + b.file), `${l.id}: ${b.file}`); assert.match(b.file, BUNDLED, `${l.id}: ${b.file} is not in the glob of Hdl.jsx`); continue; }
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
    if (['p', 'note', 'def'].includes(b.type)) assert.notEqual(b.text.id, b.text.en, `${l.id}: ${b.text.en}`);
  }
});

test('Verilog examples print what the lessons show', { skip: spawnSync('iverilog', ['-V']).error && 'iverilog is not installed' }, () => {
  const OUT = mkdtempSync(join(tmpdir(), 'hdl-'));
  for (const name of ['adder4', 'race', 'seqdet', 'gray', 'sync_fifo', 'async_fifo', 'uart', 'cpu_sum', 'adders', 'spi', 'tmds', 'crc', 'window', 'camera', 'toggle', 'fixed', 'fir', 'iir', 'cordic', 'radio', 'fft_memory', 'fft_pipeline', 'gcd', 'skid', 'gate', 'order', 'axi', 'map', 'sta', 'noc', 'corner', 'analyser', 'budget', 'spectrum_check', 'booth', 'serial', 'cache', 'predict', 'msi', 'msi_bug', 'msi_overtake', 'litmus', 'tlb', 'pipe_random', 'pipe_cpi', 'pipe_trap', 'iron', 'micro', 'collide', 'tomasulo', 'ooo_random', 'ooo_speed', 'stack', 'alias', 'locks', 'bus', 'modulo', 'vector', 'secded', 'systolic', 'flow', 'gates', 'moore', 'sched', 'sem', 'sorter', 'bits', 'loops', 'pointers', 'layout', 'heap', 'encode', 'calls']) {
    const r = spawnSync('make', ['-s', '-C', HDL, name, `OUT=${OUT}`], { encoding: 'utf8' });
    assert.equal(r.status, 0, `${name}: ${r.stderr}`);
    const shown = readFileSync(`${HDL}out/${name}.txt`, 'utf8').trim().split('\n');
    const printed = r.stdout.trim().split('\n').filter((x) => !/\$finish|^make/.test(x));
    assert.deepEqual(printed.map((x) => x.trimEnd()), shown.map((x) => x.trimEnd()), name);
  }
});

// The digital systems lab, the DSP part and the complex systems part follow the standard of the theory tracks, with their own exam problems.
const inLab = (x) => /^(ca|st|lb|dh|sk|pa|ak|al)-/.test(x.level);
const graphs = { ...LAB_GRAPHS, ...HARD_GRAPHS, ...SOC_GRAPHS, ...FINAL_GRAPHS, ...ARCH_GRAPHS, ...MODERN_GRAPHS, ...STRUCT_GRAPHS, ...C_GRAPHS };
const lessons = CHIP_LESSONS.filter(inLab);
const problems = CHIP_PROBLEMS.filter(inLab);

test('lab lessons have proofs, examples, challenges, questions, practice and an exam problem', () => {
  checkLessons({ lessons, problems, exams: CHIP_EXAM_TOPICS.flatMap((g) => g.items), levels: ['ca-bahasa', 'ca-mesin', 'st-logika', 'st-sistem', 'lb-papan', 'lb-gambar', 'dh-angka', 'dh-mesin', 'sk-alur', 'sk-susun', 'pa-proyek', 'ak-prosesor', 'ak-memori', 'al-eksekusi', 'al-data'], graphs, diagrams: DIAGRAMS, code: HDL });
});
test('lab plots draw over their whole slider', () => checkGraphs({ lessons, graphs }));
test('lab practice answers agree with a second method', () => checkProblems({ lessons, problems, again: { ...LAB_AGAIN, ...HARD_AGAIN, ...SOC_AGAIN, ...FINAL_AGAIN, ...ARCH_AGAIN, ...MODERN_AGAIN, ...STRUCT_AGAIN, ...C_AGAIN } }));
checkExams({ lessons, topics: CHIP_EXAM_TOPICS, second: { ...LAB_SECOND, ...HARD_SECOND, ...SOC_SECOND, ...FINAL_SECOND, ...ARCH_SECOND, ...MODERN_SECOND, ...STRUCT_SECOND, ...C_SECOND } });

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
  for (const g of CHIP_PROBLEMS.filter((x) => !inLab(x))) {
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

// The challenges with an answer in numbers: each claim is recomputed by brute force or simulation.
test('olympiad and interview challenges say what a simulation finds', () => {
  const near = (a, b, tol = 0.005) => assert.ok(Math.abs(a - b) <= tol * Math.abs(b), `${a} vs ${b}`);
  // bit-gerbang: minimum of 100 ten-bit numbers with bitwise operations and additions on one wide word.
  const minimum = (list) => {
    let ops = 0; const op = (x) => { ops++; return x; };
    const w = 20n; const all = (v) => range(64).reduce((s, i) => s | (v << (BigInt(i) * w)), 0n);
    const [F, L] = [op(all(1023n)), op(all(1n))]; // constants count as one instruction each
    const pad = op(range(14).reduce((s, i) => s | (1023n << (BigInt(50 + i) * w)), 0n));
    const r = list.reduce((s, v, i) => s | (BigInt(v) << BigInt(10 * i)), 0n);
    const low = (x, y) => { const t = op(x + op(y ^ F)); const g = op(op(t >> 10n) & L); return op(y ^ op(op(x ^ y) & op(F + g))); };
    let x = op(low(op(r & F), op(op(r >> 10n) & F)) | pad);
    for (let s = 32n; s; s >>= 1n) x = low(x, op(x >> (s * w)));
    return [Number(op(x & 1023n)), ops];
  };
  let seed = 3; const rnd = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  for (let i = 0; i < 300; i++) { const list = range(100).map(() => rnd(1024) | (i % 3 ? 512 : 0)); const [m, ops] = minimum(list); assert.equal(m, Math.min(...list)); assert.equal(ops, 70); }

  // kombinasional: distance between two black pixels from thermometer codes.
  const span = (r) => range(r.length - 1).map((i) => +(r.slice(0, i + 1).some(Boolean) && r.slice(i + 1).some(Boolean)));
  const [H, Wd] = [5, 6];
  for (let p = 0; p < H * Wd; p++) for (let q = p + 1; q < H * Wd; q++) {
    const on = (i, j) => [p, q].includes(i * Wd + j);
    const ones = [...span(range(H).map((i) => range(Wd).some((j) => on(i, j)))), ...span(range(Wd).map((j) => range(H).some((i) => on(i, j))))].reduce((a, b) => a + b);
    assert.equal(ones, Math.abs(Math.floor(p / Wd) - Math.floor(q / Wd)) + Math.abs((p % Wd) - (q % Wd)));
  }
  // Threshold tree: try every setting of the thresholds.
  const tree = [[[1, 0], [1, 1, 1, 0], 1], [[1, 0], [1, 0, 1, 0], 1]].map((t) => { let n = 0; const on = (k, ...x) => +(x.reduce((a, b) => a + b) >= k); for (const a of [1, 2]) for (const b of [1, 2, 3, 4]) for (const c of [1, 2, 3]) n += on(c, on(a, ...t[0]), on(b, ...t[1]), t[2]); return n; });
  assert.deepEqual(tree, [18, 16]);

  // sekuensial: useful skew, all delays in units of 0.01 ns.
  const best = (pad) => { let r = [1e9]; for (let d = -100; d <= 100; d++) { if (10 + 10 + pad < 6 + d || 10 + 5 < 6 - d) continue; r = [r, [Math.max(198 - d, 128 + d), d]].sort((a, b) => a[0] - b[0])[0]; } return r; };
  assert.deepEqual(best(0), [184, 14]); assert.deepEqual(best(21), [163, 35]);

  // fsm: smallest Moore machine for "divisible by n, least significant bit first".
  const states = (n) => {
    const key = ([r, w]) => r * n + w; const seen = new Map([[key([0, 1]), [0, 1 % n]]]);
    const next = ([r, w], b) => [(r + w * b) % n, (2 * w) % n];
    for (const s of seen.values()) for (const b of [0, 1]) { const t = next(s, b); if (!seen.has(key(t))) seen.set(key(t), t); }
    let cls = new Map([...seen].map(([k, s]) => [k, +(s[0] === 0)])); let count = 0;
    while (new Set(cls.values()).size !== count) { count = new Set(cls.values()).size; const ids = new Map(); cls = new Map([...seen].map(([k, s]) => { const sig = [cls.get(k), ...[0, 1].map((b) => cls.get(key(next(s, b))))].join(); if (!ids.has(sig)) ids.set(sig, ids.size); return [k, ids.get(sig)]; })); }
    return [seen.size, count];
  };
  assert.deepEqual(states(5), [20, 5]); assert.deepEqual([7, 9, 11].map((n) => states(n)[1]), [7, 9, 11]);
  for (let x = 0; x < 2000; x++) { let q = 0; for (let v = x; v; v >>= 1) q = (3 * (q + (v & 1))) % 5; assert.equal(q === 0, x % 5 === 0); }

  // fifo-pipeline: credits over a link with 4 cycles each way and one cycle in the buffer.
  const link = (N, stall = 0) => { let credit = N; const data = []; const back = []; let [buf, sent, top] = [0, 0, 0]; for (let t = 0; t < 9000; t++) { credit += back.filter((x) => x === t).length; if (buf && t >= stall) { buf--; back.push(t + 4); } buf += data.filter((x) => x === t).length; if (credit) { credit--; sent++; data.push(t + 4); } while (data[0] <= t) data.shift(); while (back[0] <= t) back.shift(); top = Math.max(top, buf); } return [sent / 9000, top]; };
  near(link(9)[0], 1, 0.001); near(link(8)[0], 8 / 9, 0.002); near(link(6)[0], 2 / 3, 0.002); assert.equal(link(9, 500)[1], 9);

  // kenapa-verifikasi, uvm-lanjut, testbench, coverage: chances.
  near(Math.log(0.01) / Math.log1p(-(2 ** -32)) / 1000 / 86400, 228.9); assert.equal(range(200).find((n) => 0.95 ** n <= 0.01), 90);
  near(1 - (1 - 1 / 2000) ** 2000, 0.632); assert.equal(range(9).find((n) => (1 - 1 / 2000) ** (2000 * n) <= 0.05), 3);
  const lfsr = []; for (let s = 1, i = 0; i < 255; i++) { lfsr.push(s); s = ((s << 1) & 255) | (((s >> 7) ^ (s >> 5) ^ (s >> 4) ^ (s >> 3)) & 1); } assert.equal(new Set(lfsr).size, 255);
  assert.equal(new Set(lfsr.map((v, i) => v * 256 + lfsr[(i + 1) % 255])).size, 255); assert.ok(lfsr.every((v, i) => v !== lfsr[(i + 1) % 255]));
  const collect = (ps) => { let s = 0; const h = 0.01; for (let t = h / 2; t < 3000; t += h) s += h * (1 - ps.reduce((a, p) => a * (1 - Math.exp(-p * t)), 1)); return s; };
  near(collect([...Array(9).fill(0.11), 0.01]), 103.8, 0.01); near(collect(Array(10).fill(0.1)), 29.3, 0.01);

  // fifo-verilog: pointers modulo 2D for a depth that is no power of two.
  for (const [mod, good] of [[12, true], [16, false]]) { let [w, r] = [0, 0]; let ok = true; const mem = []; const model = []; for (let i = 0; i < 4000; i++) { const idx = (p) => p % 6; const used = (w - r + mod) % mod; if (used !== model.length) ok = false; if (rnd(2) && used < 6) { mem[idx(w)] = i; model.push(i); w = (w + 1) % mod; } else if (used) { if (mem[idx(r)] !== model.shift()) ok = false; r = (r + 1) % mod; } } assert.equal(ok, good, String(mod)); }

  // sintesis: reachable multiples of x with one and with two adders.
  const grow = (set) => { const out = new Set(); for (const a of set) for (const b of set) for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) for (const v of [(a << i) + (b << j), Math.abs((a << i) - (b << j))]) if (v > 0 && v < 2048) out.add(v); return out; };
  const one = grow([1]); assert.ok(!one.has(231)); assert.ok([...one].some((v) => grow([1, v]).has(231))); assert.equal(8 * 28 + 7, 231); assert.equal(7 * 33, 231);

  // cdc: skew of more than one source period mixes three Gray codes.
  const gray = (i) => i ^ (i >> 1); const ungray = (g) => range(16).find((i) => gray(i) === g);
  assert.equal(ungray(gray(0) ^ (gray(1) ^ gray(2))), 3); assert.equal(ungray(gray(6) ^ (gray(7) ^ gray(8))), 9);

  // randomisasi: x < y over four bits, uniform over solutions or with x solved first.
  const pairs = range(16).flatMap((x) => range(16).filter((y) => y > x).map((y) => [x, y])); assert.equal(pairs.length, 120);
  near(pairs.filter(([x]) => x === 0).length / 120, 0.125); near(range(15).reduce((s, x) => s + 1 / 15 / (15 - x), 0), 0.2212);

  // assertion: the overlapping rule against a counter of open requests, on every trace of 6 cycles.
  let fooled = 0; let shortest = null;
  for (let q = 0; q < 64; q++) for (let a = 0; a < 64; a++) { const R = (t) => (q >> t) & 1; const A = (t) => (a >> t) & 1; const sva = range(6).every((t) => !R(t) || [1, 2, 3, 4].some((d) => A(t + d))); const n = range(6).reduce((s, t) => s + R(t) - A(t), 0); if (sva && n > 0) { fooled++; if (!shortest || q + a < shortest[0] + shortest[1]) shortest = [q, a]; } } assert.ok(fooled); assert.deepEqual(shortest, [3, 4]);

  // formal: smallest k for which k-induction proves c != 12.
  const step = (c) => (c === 9 ? 0 : (c + 1) & 15); const bad = (c) => c === 12;
  assert.equal(range(16).slice(1).find((k) => !range(16).some((c) => { let s = c; for (let i = 0; i < k; i++) { if (bad(s)) return false; s = step(s); } return bad(s); })), 3);

  // uvm-arsitektur and uvm-sequence.
  assert.equal(range(200).filter((i) => 4 * (i + 1) + 30 > 800).length, 8);
  const ends = {}; const go = (left, reg, seen) => { if (!left[0].length && !left[1].length) { ends[reg] = (ends[reg] || 0) + 1; return; } [0, 1].forEach((k) => { if (!left[k].length) return; const l = left.map((x) => [...x]); const s = [...seen]; if (l[k].shift() === 'r') { s[k] = reg; go(l, reg, s); } else go(l, s[k] | (1 << k), s); }); }; go([['r', 'w'], ['r', 'w']], 0, [0, 0]); assert.deepEqual(ends, { 1: 2, 2: 2, 3: 2 });

  // fpga-uart, cpu-riscv, cpu-verifikasi.
  near(27e6 / 29 / 921600 - 1, 0.0102, 0.01); near(27e6 / 14 / 2e6 - 1, -0.0357, 0.01); near(27e6 / 13 / 2e6 - 1, 0.0385, 0.01); assert.equal(Math.round((2 ** 16 * 2e6) / 27e6), 4855); assert.ok(Math.abs((4855 * 27e6) / 2 ** 16 / 2e6 - 1) < 1e-4);
  const top = (x) => ((x + 0x800) >>> 12) & 0xfffff; const lowPart = (x) => ((x & 0xfff) ^ 0x800) - 0x800; assert.equal(top(0xdeadbeef), 0xdeadc); assert.equal(lowPart(0xdeadbeef), -273);
  for (let i = 0; i < 3000; i++) { const x = (rnd(65536) * 65536 + rnd(65536)) >>> 0; assert.equal(((top(x) << 12) + lowPart(x)) >>> 0, x); }
  for (const [n, want, both] of [[32, 0.0596, 0.000946], [4, 0.328, 0.0469]]) { let [hit, dbl] = [0, 0]; for (let d = 1; d < n; d++) for (let a = 0; a < n; a++) { for (let b = 0; b < n; b++) if (a === d || b === d) hit++; for (let e = 0; e < n; e++) if (a === d && e === d) dbl++; } near(hit / n ** 3, want); near(dbl / n ** 3, both); }
});
