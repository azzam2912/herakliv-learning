// Building blocks for lessons. Text may hold $math$, **bold** and {漢字|かんじ}.
// Every text argument pair is (Indonesian, English).

export const h = (id, en) => ({ type: 'h', text: { id, en } });
export const p = (id, en) => ({ type: 'p', text: { id, en } });
export const note = (id, en) => ({ type: 'note', text: { id, en } });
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
