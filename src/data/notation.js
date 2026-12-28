// Line notation for the chip and signal lessons. Texts come as "Indonesia ¦ English" (Verilog needs | itself);
// one text alone serves both languages. ‹code› is inline code, [text](url) a link. Sources are
// String.raw, so LaTeX keeps single backslashes; a backtick is written \`.
//
//   # heading                 . paragraph             ! note
//   * list item               | table | row           = LaTeX line
//   $ file in hdl/ or dsp/    > name of a make target or Python script; shows out/<name>.txt
//   _ code line, indentation kept
//   ~ signal wave labels...   waveform row (see Hdl.jsx), then a caption line: % text
//   @ diagram-name caption    (@ skema/name caption: a circuit drawing from circuits/drawings.js;
//                             @ gambar/name.png caption: a picture from public/, described by its caption)    & graph-name caption (data/signals/graphs.js)
//   { challenge   {! proof    {= worked example (starts open)    the lines up to } are its solution
//   : term :: definition      a boxed definition; term and text both as "Indonesia ¦ English"
//   ? question    + right answer    - wrong answer    ^ why
import { challenge, def, example, h, list, note, p, proof, quiz } from './blocks.js';

const pair = (s) => { const f = s.split('¦').map((x) => x.trim()); return f.length > 1 ? f : [f[0], f[0]]; };
const text = (s) => { const [id, en] = pair(s); return { id, en }; };

export function lesson(id, level, title, summary, source) {
  const blocks = []; const questions = [];
  let out = blocks; let fold = null; let q = null; let open = null;
  for (const line of source.replaceAll('\\`', '`').split('\n').filter((x) => x.trim())) {
    const [, mark, rest] = /^(\{[!=]|\S) ?(.*)$/.exec(line) || [];
    const fail = () => { throw new Error(`${id}: ${line}`); };
    // Lines of the same kind join the block above them.
    const join = (type, start) => { if (open?.type !== type) { open = start(); out.push(open); } return open; };
    if (!'*|_~%='.includes(mark)) open = null;
    if (mark === '#') out.push(h(...pair(rest)));
    else if (mark === '.') out.push(p(...pair(rest)));
    else if (mark === ':') { const [term, body, more] = rest.split(' :: '); if (!body || more !== undefined) fail(); out.push(def(...pair(term), ...pair(body))); }
    else if (mark === '!') out.push(note(...pair(rest)));
    else if (mark === '*') join('list', () => list()).items.push(text(rest));
    else if (mark === '|') {
      const cells = ` ${rest} `.split(/ \|(?= )/).map((c) => (c.includes('¦') ? text(c) : c.trim()));
      const t = join('table', () => ({ type: 'table', head: null, rows: [] }));
      if (t.head) t.rows.push(cells); else t.head = cells;
    } else if (mark === '=') join('math', () => ({ type: 'math', lines: [] })).lines.push(rest);
    else if (mark === '$') out.push({ type: 'code', file: rest.trim() });
    else if (mark === '>') out.push({ type: 'run', name: rest.trim() });
    else if (mark === '_') { const s = join('snip', () => ({ type: 'snip', text: null })); s.text = s.text === null ? rest : `${s.text}\n${rest}`; }
    else if (mark === '~') { const [name, wave, ...labels] = rest.trim().split(/\s+/); join('wave', () => ({ type: 'wave', rows: [] })).rows.push({ name, wave, labels }); }
    else if (mark === '%') { if (open?.type !== 'wave') fail(); open.caption = text(rest); open = null; }
    else if (mark === '@') { const [, name, caption] = /^(\S+)\s*(.*)$/.exec(rest); const circuit = name.startsWith('skema/'); if (name.startsWith('gambar/')) { out.push({ type: 'picture', file: name.slice(7), caption: text(caption) }); continue; } out.push({ type: circuit ? 'drawing' : 'diagram', name: circuit ? name.slice(6) : name, caption: caption ? text(caption) : null }); }
    else if (mark === '&') { const [, name, caption] = /^(\S+)\s*(.*)$/.exec(rest); out.push({ type: 'graph', name, caption: text(caption) }); }
    else if (mark[0] === '{') { fold = { '{': challenge, '{!': proof, '{=': example }[mark](...pair(rest)); blocks.push(fold); out = fold.blocks; }
    else if (mark === '}') { fold = null; out = blocks; }
    else if (mark === '?') { q = { q: rest, wrong: [] }; }
    else if (mark === '+') q.right = rest;
    else if (mark === '-') q.wrong.push(rest);
    else if (mark === '^') {
      const n = questions.length;
      const at = (id.length + 2 * n + (n >> 1)) % (q.wrong.length + 1); // spreads the right answers
      const options = [...q.wrong.slice(0, at), q.right, ...q.wrong.slice(at)].map((o) => (o.includes('¦') ? pair(o) : o.trim()));
      questions.push(quiz(...pair(q.q), options, at, ...pair(rest)));
    } else fail();
  }
  if (fold) throw new Error(`${id}: fold not closed`);
  return { id, level, title: text(title), summary: text(summary), blocks, quiz: questions };
}

// Puts extra blocks (live simulations, which have no mark here) into a lesson, right after a drawing or a heading.
// `after` is the drawing's name or the Indonesian heading.
export function insertAfter(lessons, id, after, ...blocks) {
  const l = lessons.find((x) => x.id === id);
  const at = l.blocks.findIndex((b) => (b.type === 'drawing' && b.name === after) || (b.type === 'h' && b.text.id === after));
  if (at < 0) throw new Error(`${id}: nothing called "${after}"`);
  l.blocks.splice(at + 1, 0, ...blocks);
}
