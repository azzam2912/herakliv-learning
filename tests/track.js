// Checks shared by the theory tracks (electronics, signals, mathematics, physics, quantum): lessons are complete and bilingual, plots
// draw, programs print what the lessons show, and answers agree with a second calculation.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import katex from 'katex';
import { flatten } from '../src/data/blocks.js';
import { CHIP_EXAM_TOPICS } from '../src/data/chips/exams.js';
import { DRAWINGS } from '../src/data/circuits/drawings.js';
import { EXAM_TOPICS } from '../src/data/circuits/exams.js';
import { ELECTRONIC_EXAM_TOPICS } from '../src/data/electronics/exams.js';
import { MATH_EXAM_TOPICS } from '../src/data/math/exams.js';
import { PHYSICS_EXAM_TOPICS } from '../src/data/physics/exams.js';
import { QUANTUM_EXAM_TOPICS } from '../src/data/quantum/exams.js';
import { SIGNAL_EXAM_TOPICS } from '../src/data/signals/exams.js';
import en from '../src/lib/locales/en.js';
import { checkAnswer, showAnswer } from '../src/lib/si.js';

const DSP = new URL('../dsp/', import.meta.url).pathname;

function* strings(v) {
  if (typeof v === 'string') yield v;
  else if (v && typeof v === 'object') for (const x of Object.values(v)) yield* strings(x);
}
const tex = (s) => katex.renderToString(s, { throwOnError: true, strict: 'ignore' });
const checkText = (s, where) => {
  const text = s.replace(/‹[^›]*›/g, '');
  assert.doesNotMatch(text, /¦|\\`|[‹›]/, `${where}: ${s}`);
  assert.equal((text.match(/\$/g) || []).length % 2, 0, `${where}: odd $ in ${s}`);
  assert.equal((text.match(/\*\*/g) || []).length % 2, 0, `${where}: odd ** in ${s}`);
  for (const m of text.matchAll(/\$([^$]+)\$/g)) { try { tex(m[1]); } catch (e) { assert.fail(`${where}: ${m[1]}: ${e.message}`); } }
};
function* pairs(v) {
  if (v && typeof v === 'object') { if ('id' in v && 'en' in v) yield v; for (const x of Object.values(v)) yield* pairs(x); }
}

/** Every lesson of a track: enough proofs, examples, challenges, questions; text in both languages; valid LaTeX. */
export function checkLessons({ lessons, problems, exams, levels, graphs, diagrams = {}, code = DSP }) {
  assert.equal(new Set(lessons.map((l) => l.id)).size, lessons.length);
  assert.deepEqual([...new Set(lessons.map((l) => l.level))], levels);
  for (const l of lessons) {
    const all = flatten(l.blocks);
    const count = (k) => l.blocks.filter((b) => b.kind === k).length;
    assert.ok(count('proof') >= 2 && count('example') >= 2 && count('challenge') >= 3, `${l.id}: ${count('proof')} proofs, ${count('example')} examples, ${count('challenge')} challenges`);
    assert.ok(l.blocks.filter((b) => b.type === 'h').length >= 2, `${l.id}: too few sections`);
    assert.ok(l.quiz.length >= 6, `${l.id}: too few questions`);
    assert.ok(exams.some((x) => x.lesson === l.id), `${l.id}: no exam problem`);
    assert.ok(problems.some((x) => x.lesson === l.id), `${l.id}: no practice`);
    for (const b of all) {
      if (b.type === 'code') { assert.ok(existsSync(code + b.file), b.file); continue; }
      if (b.type === 'run') { assert.ok(existsSync(`${code}out/${b.name}.txt`), b.name); continue; }
      if (b.type === 'snip') continue;
      if (b.type === 'math') { b.lines.forEach((x) => { try { tex(x); } catch (e) { assert.fail(`${l.id}: ${x}: ${e.message}`); } }); continue; }
      if (b.type === 'table') b.rows.forEach((r) => assert.equal(r.length, b.head.length, `${l.id}: ragged table: ${JSON.stringify(r)}`));
      if (b.type === 'graph') assert.ok(graphs[b.name], `${l.id}: ${b.name}`);
      if (b.type === 'drawing') assert.ok(DRAWINGS[b.name], `${l.id}: ${b.name}`);
      if (b.type === 'diagram') assert.ok(diagrams[b.name], `${l.id}: ${b.name}`);
      const { blocks, ...own } = b;
      for (const s of strings(own)) checkText(s, l.id);
      if (['p', 'note', 'def'].includes(b.type)) assert.ok(b.text.id !== b.text.en || !/[a-z]{4}/.test(b.text.en.replace(/\$[^$]*\$/g, '')), `${l.id}: not translated: ${b.text.en}`);
    }
    for (const q of l.quiz) {
      for (const s of strings(q)) checkText(s, l.id);
      assert.equal(new Set(q.options.map((o) => o.en ?? o)).size, 4, `${l.id}: ${q.q.en}`);
    }
  }
}

const used = (lessons, type) => new Set(lessons.flatMap((l) => flatten(l.blocks)).filter((b) => b.name && (!type || b.type === type)).map((b) => b.name));

/** Every plot and diagram is used, and every plot draws over its whole slider. */
export function checkGraphs({ lessons, graphs, diagrams = {} }) {
  const names = used(lessons);
  for (const k of [...Object.keys(graphs), ...Object.keys(diagrams)]) assert.ok(names.has(k), k);
  for (const [k, g] of Object.entries(graphs)) {
    for (let v = g.param.min; v <= g.param.max + 1e-9; v += g.param.step) {
      for (const p of g.make(Number(v.toFixed(6)))) for (const s of p.series) {
        assert.equal(typeof (p.xName ?? ''), 'string', k);
        assert.equal(s.y.length, p.x.length, k);
        assert.ok(s.y.every((y) => y === null || Number.isFinite(y)) && s.y.some((y) => y !== null), `${k} at ${v}`);
      }
    }
  }
}

/** The Python programs print what the lessons show. */
export function checkPrograms(lessons) {
  for (const name of used(lessons, 'run')) {
    const run = spawnSync('python3', [`${DSP}${name}.py`], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.stdout, readFileSync(`${DSP}out/${name}.txt`, 'utf8'), name);
  }
}

/** Practice answers against `again[id](given)`, 25 random problems each. */
export function checkProblems({ lessons, problems, again, loose = {} }) {
  let seed = 11; const rng = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  assert.deepEqual(Object.keys(again).sort(), problems.map((g) => g.id).sort());
  for (const g of problems) {
    assert.equal(lessons.find((l) => l.id === g.lesson)?.level, g.level, g.id);
    for (let i = 0; i < 25; i++) {
      const p = g.make(rng); const v = again[g.id](p.given);
      assert.ok(Math.abs(v - p.answer) <= Math.max(Math.abs(p.answer) * (loose[g.id] ?? 0.003), 1e-9), `${g.id} ${JSON.stringify(p.given)}: ${p.answer}, second way ${v}`);
      assert.equal(checkAnswer(p.tol === 0 ? String(p.answer) : showAnswer(p.answer, p.unit), p.answer, p.tol), 'right', `${g.id}: ${showAnswer(p.answer, p.unit)}`);
      for (const s of strings([p.ask, p.steps])) checkText(s, g.id);
    }
  }
}

/** Exam problems: well formed, and every answer agrees with `second[id][part]()`. */
export function checkExams({ lessons, topics, second }) {
  const exams = topics.flatMap((g) => g.items);
  test('exam problems are well formed', () => {
    const ids = [EXAM_TOPICS, ELECTRONIC_EXAM_TOPICS, SIGNAL_EXAM_TOPICS, MATH_EXAM_TOPICS, PHYSICS_EXAM_TOPICS, QUANTUM_EXAM_TOPICS, CHIP_EXAM_TOPICS].flat().flatMap((g) => g.items).map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const g of topics) assert.ok(en.exam.topics[g.id], g.id);
    for (const x of exams) {
      assert.ok(lessons.some((l) => l.id === x.lesson), x.id);
      assert.ok(x.parts.length >= 4 && x.parts.length <= 8, x.id);
      for (const v of pairs(x)) if (v !== x && v.id !== undefined && v.en !== undefined) { checkText(v.id, x.id); checkText(v.en, x.id); }
      for (const p of x.parts) assert.equal(checkAnswer(p.tol ? showAnswer(p.answer, p.unit) : String(p.answer), p.answer, p.tol), 'right', `${x.id}: ${showAnswer(p.answer, p.unit)}`);
    }
  });
  for (const x of exams) {
    test(`exam ${x.id}: every answer agrees with a second calculation`, () => {
      assert.equal(second[x.id]?.length, x.parts.length, x.id);
      x.parts.forEach((p, i) => { const v = second[x.id][i](); assert.ok(Math.abs(v - p.answer) <= Math.max(Math.abs(p.answer) * (p.tol ? 0.004 : 1e-9), 1e-15), `${x.id} part ${i + 1}: ${p.answer}, second way ${v}`); });
    });
  }
}
