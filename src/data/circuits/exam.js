// Exam problems: long, several parts, university level. exams.js collects them all.
//   exam(id, lesson, minutes, [title], [question], { els, netlist, omega, source }, [hint], ...parts)
//   { source: { name, url } } names the competition or book a problem comes from.
//   part([question], unit, answer, [solution], tol)
// Text pairs are [Indonesian, English], written with String.raw so LaTeX needs no doubled backslashes.
// `answer` is computed from the formula in the solution; tests/exams.test.js checks each one another way.
export const r = String.raw;
const pair = ([id, en]) => ({ id, en });

export const part = (q, unit, answer, sol, tol = 0.02) => ({ q: pair(q), unit, answer, sol: pair(sol), tol });
export const exam = (id, lesson, minutes, title, ask, { els, netlist, omega, source } = {}, hint, ...parts) => ({
  id, lesson, minutes, title: pair(title), ask: pair(ask), els, netlist, omega, source, hint: pair(hint), parts,
});

export const w = (...pts) => pts.slice(1).map((b, i) => ({ k: 'W', a: pts[i], b }));
export const dots = (...pts) => pts.map((at) => ({ k: 'dot', at }));
export const gnd = (...pts) => pts.map((at) => ({ k: 'gnd', at }));
export const el = (k, a, b, t, v, more) => ({ k, a, b, t, v, ...more });
