// The content is data, so it can be wrong in checkable ways: romaji that doesn't match the
// kana, a worked example the solver disagrees with, a quiz without a right answer.
import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { PHRASES } from '../src/data/nihongo/phrases.js';
import { WORDS, KANJI } from '../src/data/nihongo/words.js';
import { NIHONGO_LESSONS } from '../src/data/nihongo/lessons.js';
import { CIRCUIT_LESSONS } from '../src/data/circuits/lessons.js';
import { DRAWINGS, LAB_PRESETS } from '../src/data/circuits/drawings.js';
import { PROBLEMS } from '../src/data/circuits/problems.js';
import { flatten } from '../src/data/blocks.js';
import { JLPT, LEVELS } from '../src/lib/levels.js';
import { parseNetlist, solve, abs } from '../src/lib/mna.js';
import { bode, transient } from '../src/lib/sim.js';
import { checkAnswer } from '../src/lib/si.js';
import { BASIC, VOICED, COMBO, toHiragana } from '../src/lib/kana.js';
import { reading, plain } from '../src/lib/ruby.js';
import { GRAMMAR } from '../src/data/nihongo/grammar.js';
import { dealJlpt, nearMisses } from '../src/lib/jlpt.js';
import id from '../src/lib/locales/id.js';
import en from '../src/lib/locales/en.js';

const near = (a, b, msg, tol = 1e-6) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${msg}: ${a} vs ${b}`);

const SOUND = new Map([...BASIC, ...VOICED, ...COMBO].flatMap((r) => r.cells.filter(Boolean)).map((c) => [c.h, c.r]));
Object.entries({ ふぁ: 'fa', ふぃ: 'fi', ちぇ: 'che', しぇ: 'she', じぇ: 'je', てぃ: 'ti', うぃ: 'wi' }).forEach(([k, v]) => SOUND.set(k, v));

/** Regex for the romaji of a kana string; は へ を may be read as particles. */
function romajiPattern(kana) {
  const s = toHiragana(kana).replace(/[^ぁ-ゖー]/g, '');
  let out = ''; let double = false; let vowel = '';
  for (let i = 0; i < s.length; i++) {
    if (s[i] === 'っ') { double = true; continue; }
    if (s[i] === 'ー') { out += vowel; continue; }
    let r = SOUND.get(s.slice(i, i + 2));
    const c = s[i];
    if (r) i++;
    else {
      r = SOUND.get(c);
      assert.ok(r, `no sound for ${s.slice(i, i + 2)} in ${kana}`);
      if (c === 'ん' && /[あいうえおやゆよ]/.test(s[i + 1] || '')) r = "n'";
    }
    vowel = r.slice(-1);
    if (double) { r = (r.startsWith('ch') ? 't' : r[0]) + r; double = false; }
    if (c === 'は' && r === 'ha') r = '(?:ha|wa)';
    if (c === 'へ' && r === 'he') r = '(?:he|e)';
    out += r;
  }
  return new RegExp(`^${out}$`);
}

const allJapanese = [
  ...PHRASES.flatMap((g) => g.items), ...WORDS.flatMap((g) => g.items), ...KANJI.map((k) => k.example),
  ...NIHONGO_LESSONS.flatMap((l) => flatten(l.blocks).filter((b) => b.type === 'ex').flatMap((b) => b.rows)),
];
// JLPT lessons, words and kanji beyond the first ones are written without romaji.
const withRomaji = allJapanese.filter((x) => x.romaji);
const jlptText = NIHONGO_LESSONS.flatMap((l) => l.blocks).flatMap((b) => (b.type === 'g' ? b.rows : b.type === 'read' ? [b] : []));

test('romaji matches the kana reading', () => {
  const bad = withRomaji.filter((x) => !romajiPattern(reading(x.jp)).test(x.romaji.replace(/[\s,.-]/g, '')));
  assert.deepEqual(bad.map((x) => `${reading(x.jp)} | ${x.romaji}`), []);
});

test('every kanji in the content carries furigana, and only kanji do', () => {
  for (const { jp } of [...allJapanese, ...jlptText]) {
    assert.doesNotMatch(jp.replace(/\{[^}]*\}/g, ''), /[\u4e00-\u9fff{}|]/, jp);
    for (const m of jp.matchAll(/\{([^|]+)\|([^}]+)\}/g)) assert.match(m[2], /^[ぁ-ゖ]+$/, jp);
  }
  for (const k of KANJI) assert.ok(plain(k.example.jp).includes(k.k), `${k.k} missing from its example`);
});

test('card ids are unique', () => {
  const ids = [...PHRASES, ...WORDS].flatMap((g) => g.items.map((x) => x.id)).concat(KANJI.map((k) => k.id));
  assert.equal(new Set(ids).size, ids.length);
});

/** Every { id, en } pair or string inside a value. */
function* texts(v, path = '') {
  if (typeof v === 'string') yield [path, v];
  else if (Array.isArray(v)) for (let i = 0; i < v.length; i++) yield* texts(v[i], `${path}[${i}]`);
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) yield* texts(v[k], `${path}.${k}`);
}

const checkMath = (s, path) => {
  assert.equal((s.match(/\$/g) || []).length % 2, 0, `odd $ in ${path}: ${s}`);
  for (const m of s.matchAll(/\$([^$]+)\$/g)) katex.renderToString(m[1], { throwOnError: true, strict: 'ignore' });
};

test('lessons are complete, bilingual and renderable', () => {
  for (const l of [...NIHONGO_LESSONS, ...CIRCUIT_LESSONS]) {
    for (const [path, s] of texts(l, l.id)) if (!/\.(lines|netlist)/.test(path)) checkMath(s, path);
    assert.ok((NIHONGO_LESSONS.includes(l) ? JLPT : LEVELS).includes(l.level), l.id);
    for (const b of flatten(l.blocks)) {
      if (b.type === 'math') b.lines.forEach((x) => katex.renderToString(x, { throwOnError: true, strict: 'ignore' }));
      if (b.type === 'drawing') assert.ok(DRAWINGS[b.name], `${l.id}: no drawing ${b.name}`);
      if (b.type === 'table') b.rows.forEach((r) => assert.equal(r.length, b.head.length, `${l.id}: ragged table`));
      if (b.text) assert.ok(b.text.id && b.text.en, `${l.id}: missing language`);
    }
    assert.ok(l.quiz.length >= 3, l.id);
    for (const q of l.quiz) {
      assert.ok(q.options[q.answer] !== undefined, `${l.id}: ${q.q.en}`);
      assert.ok(q.q.id && q.q.en && q.why.id && q.why.en, `${l.id}: ${q.q.en}`);
    }
  }
});

test('worked examples agree with the solver', () => {
  for (const [name, d] of Object.entries(DRAWINGS)) {
    if (!d.netlist) continue;
    const { elements, errors } = parseNetlist(d.netlist);
    assert.deepEqual(errors, [], name);
    const r = solve(elements, d.omega || 0);
    assert.equal(r.error, undefined, name);
    const at = (k) => r.nodes[k] ?? r.currents[k];
    for (const [k, v] of Object.entries(d.expect || {})) near(at(k).re, v, `${name} ${k}`, d.tol);
    for (const [k, v] of Object.entries(d.expectAbs || {})) near(abs(at(k)), v, `${name} |${k}|`, d.tol);
    // Values printed on the drawing are the ones in the netlist.
    for (const el of d.els.filter((e) => 'RLCVI'.includes(e.k[0]) && e.v && e.t)) {
      const n = elements.find((e) => e.name.toUpperCase() === el.t.replace(/[_{}]/g, '').toUpperCase());
      assert.ok(n, `${name}: ${el.t} not in netlist`);
      assert.equal(checkAnswer(el.v, n.value, 1e-9), 'right', `${name}: ${el.t}`);
    }
  }
  for (const [k] of LAB_PRESETS) assert.ok(DRAWINGS[k].netlist, k);
});

test('simulations in the lessons run and match their formulas', () => {
  for (const l of CIRCUIT_LESSONS) {
    for (const b of flatten(l.blocks).filter((x) => x.type === 'sim')) {
      const { elements, errors } = parseNetlist(b.netlist);
      assert.deepEqual(errors, [], l.id);
      const run = b.mode === 'time' ? transient(elements, b.tEnd, { omega: b.omega }) : null;
      assert.equal(run?.error, undefined, l.id);
      assert.ok(b.check.length, `${l.id}: simulation without a check`);
      for (const c of b.check) {
        if (run) {
          const k = (c.t / b.tEnd) * (run.t.length - 1); const i = Math.min(Math.floor(k), run.t.length - 2);
          const v = run.nodes[c.node][i] + (k - i) * (run.nodes[c.node][i + 1] - run.nodes[c.node][i]);
          assert.ok(Math.abs(v - c.v) <= c.tol, `${l.id} ${c.node}(${c.t}): ${v} vs ${c.v}`);
        } else {
          const { db } = bode(elements, c.node, c.w, c.w * 2, 2);
          assert.ok(Math.abs(db[0] - c.db) <= c.tol, `${l.id} ${c.node}(${c.w}): ${db[0]} vs ${c.db}`);
        }
      }
      b.nodes.forEach((n) => assert.ok(elements.some((e) => e.nodes.includes(n)), `${l.id}: ${n}`));
    }
  }
});

test('practice answers agree with the solver over many random draws', () => {
  let seed = 1;
  const rng = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  for (const g of PROBLEMS) {
    assert.ok(LEVELS.includes(g.level), g.id);
    assert.ok(CIRCUIT_LESSONS.some((l) => l.id === g.lesson), `${g.id}: unknown lesson`);
    for (let n = 0; n < 200; n++) {
      const q = g.make(rng);
      if (q.transient) {
        const { v, r, c, t } = q.transient;
        let x = 0; const N = 20000; const dt = t / N;
        for (let i = 0; i < N; i++) { const k = (v - x) / (r * c); x += dt * (v - (x + (dt / 2) * k)) / (r * c); }
        near(q.answer, x, g.id);
      } else if (q.sim) {
        if (n >= 40) break; // a transient each; the formula has no branches to miss
        const r = transient(parseNetlist(q.netlist).elements, q.sim.tEnd);
        near(Math.max(...r.nodes[q.sim.node]), q.answer, g.id, q.sim.tol);
      } else {
        const { elements, errors } = parseNetlist(q.netlist);
        assert.deepEqual(errors, [], g.id);
        near(q.answer, q.probe(solve(elements, q.omega || 0)), g.id);
      }
      if (n < 20) [q.ask.id, q.ask.en, ...q.steps].forEach((s) => checkMath(s, g.id));
    }
  }
});

test('both locales have the same keys and placeholders', () => {
  const flat = (o) => Object.fromEntries([...texts(o)].map(([k, v]) => [k, (v.match(/\{\w+\}/g) || []).sort().join()]));
  assert.deepEqual(flat(id), flat(en));
});

test('every Japanese lesson has at least ten distinct questions, all with furigana', () => {
  for (const l of NIHONGO_LESSONS) {
    assert.ok(l.quiz.length >= 10, `${l.id}: ${l.quiz.length} questions`);
    assert.equal(new Set(l.quiz.map((q) => q.q.id)).size, l.quiz.length, `${l.id}: repeated question`);
    for (const q of l.quiz) {
      assert.equal(new Set(q.options.map((o) => o.id || o)).size, q.options.length, `${l.id}: ${q.q.id}`);
      for (const [path, s] of texts(q, l.id)) assert.doesNotMatch(s.replace(/\{[^}]*\}/g, ''), /[\u4e00-\u9fff{}|]|::|^\*[^*]/, `${path}: ${s}`);
    }
  }
});

test('every lesson has sections for the "on this page" list', () => {
  for (const l of [...NIHONGO_LESSONS, ...CIRCUIT_LESSONS]) assert.ok(l.blocks.filter((b) => b.type === 'h').length >= 2, l.id);
});

test('the lesson list is complete and the grammar index points at real places', () => {
  assert.equal(new Set(NIHONGO_LESSONS.map((l) => l.id)).size, NIHONGO_LESSONS.length);
  for (const l of NIHONGO_LESSONS) assert.ok(l.title, 'unknown lesson id in ORDER');
  for (const g of GRAMMAR) if (g.at) assert.equal(NIHONGO_LESSONS.find((l) => l.id === g.lesson).blocks[g.at.slice(1)].type, 'g', g.pattern);
});

test('JLPT practice deals ten sound questions of every kind', () => {
  assert.ok(nearMisses('きょう').includes('きょ'));
  assert.ok(nearMisses('がっこう').includes('がこう'));
  const ask = { reading: (w) => ({ id: w, en: w }), vocab: (w) => ({ id: w, en: w }) };
  for (const level of ['n5', 'n4', 'n3']) {
    for (const type of ['grammar', 'reading', 'vocab']) {
      for (let i = 0; i < 200; i++) {
        const items = dealJlpt(level, type, ask);
        assert.equal(items.length, 10);
        for (const x of items) {
          assert.ok(x.options[x.answer] !== undefined);
          assert.equal(new Set(x.options.map((o) => o.id || o)).size, x.options.length, JSON.stringify(x.options));
        }
      }
    }
  }
});
