// Building blocks for lessons. Text may hold $math$, **bold** and {漢字|かんじ}.
// Every text argument pair is (Indonesian, English).

export const h = (id, en) => ({ type: 'h', text: { id, en } });
export const p = (id, en) => ({ type: 'p', text: { id, en } });
export const note = (id, en) => ({ type: 'note', text: { id, en } });
/** A definition: the term, then what it means. */
export const def = (termId, termEn, id, en) => ({ type: 'def', term: { id: termId, en: termEn }, text: { id, en } });
export const math = (...lines) => ({ type: 'math', lines });
export const list = (...items) => ({ type: 'list', items: items.map(([id, en]) => ({ id, en })) });
export const ex = (...rows) => ({ type: 'ex', rows: rows.map(([jp, romaji, id, en]) => ({ jp, romaji, meaning: { id, en } })) });
/** Cells are strings (same in both languages) or [id, en] pairs. */
export const table = (head, ...rows) => {
  const cell = (c) => (Array.isArray(c) ? { id: c[0], en: c[1] } : c);
  return { type: 'table', head: head.map(cell), rows: rows.map((r) => r.map(cell)) };
};
export const drawing = (name, id, en) => ({ type: 'drawing', name, caption: id && { id, en } });
/** Multiple choice; options are strings or [id, en]; `answer` is the index of the right one. */
export const quiz = (qId, qEn, options, answer, whyId, whyEn) => ({
  q: { id: qId, en: qEn },
  options: options.map((o) => (Array.isArray(o) ? { id: o[0], en: o[1] } : o)),
  answer,
  why: { id: whyId, en: whyEn },
});

/** Hidden until opened: a proof or side road. */
export const proof = (id, en, ...blocks) => ({ type: 'fold', kind: 'proof', text: { id, en }, blocks });
/** A hard problem; the blocks are its solution, hidden until opened. */
export const challenge = (id, en, ...blocks) => ({ type: 'fold', kind: 'challenge', text: { id, en }, blocks });
/** A worked example. It starts open. */
export const example = (id, en, ...blocks) => ({ type: 'fold', kind: 'example', text: { id, en }, blocks });
/** Live simulation. `check` lists { node, t, v, tol } or { node, w, db, tol } for the tests. */
export const simTime = (netlist, { tEnd, nodes, omega = 0, check = [] }, id, en) => ({ type: 'sim', mode: 'time', netlist, tEnd, nodes, omega, check, caption: { id, en } });
export const simBode = (netlist, { w1, w2, nodes, check = [] }, id, en) => ({ type: 'sim', mode: 'bode', netlist, w1, w2, nodes, check, caption: { id, en } });

/** All blocks, including those inside folds. */
export const flatten = (blocks) => blocks.flatMap((b) => [b, ...(b.blocks ? flatten(b.blocks) : [])]);
