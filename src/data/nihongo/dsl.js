// Compact notation for the JLPT lessons, one block per line. Fields are split by " | " (with
// spaces, so furigana {漢字|かんじ} is safe). Every text comes as Indonesian | English.
//
//   # judul | heading                      . paragraf | paragraph        ! catatan | note
//   @ pola | bentuk | arti | meaning       grammar point; the lines below belong to it:
//     > penjelasan | explanation
//     - contoh | arti | meaning
//   ~ Japanese paragraph | terjemahan | translation          reading passage
//   ? soal | question | salah / *benar / salah | alasan | reason     quiz; leave out the second field
//     when both languages ask the same, and write `arti :: meaning` for an option that differs
import { h, note, p, quiz } from '../blocks.js';

function question(f, id) {
  const [q, qEn, options, whyId, whyEn] = f.length === 4 ? [f[0], ...f] : f;
  if (!whyEn || f.length > 5) throw new Error(`${id}: ${f.join(' | ')}`);
  const all = options.split(' / ');
  const answer = all.findIndex((o) => o[0] === '*');
  if (answer < 0) throw new Error(`${id}: no right answer in ${q}`);
  const option = (o) => { const pair = o.replace(/^\*/, '').split(' :: '); return pair.length > 1 ? pair : pair[0]; };
  return quiz(q, qEn, all.map(option), answer, whyId, whyEn);
}

/** Questions outside the lessons: a line `= lesson-id`, then its `?` lines. Returns { id: questions }. */
export function extraQuiz(source) {
  const out = {};
  let id;
  for (const line of source.split('\n').map((x) => x.trim()).filter(Boolean)) {
    if (line[0] === '=') out[id = line.slice(1).trim()] = [];
    else out[id].push(question(line.slice(1).trim().split(' | '), id));
  }
  return out;
}

export function lesson(id, title, summary, source) {
  const blocks = []; const questions = [];
  let point = null;
  for (const line of source.split('\n').map((x) => x.trim()).filter(Boolean)) {
    const mark = line[0];
    const f = line.slice(1).trim().split(' | ');
    if (mark === '?') { questions.push(question(f, id)); continue; }
    const need = { '#': 2, '.': 2, '!': 2, '@': 4, '>': 2, '-': 3, '~': 3 }[mark];
    if (f.length !== need) throw new Error(`${id}: ${line}`);
    if (mark === '#') blocks.push(h(...f));
    else if (mark === '.') blocks.push(p(...f));
    else if (mark === '!') blocks.push(note(...f));
    else if (mark === '@') blocks.push(point = { type: 'g', pattern: f[0], form: f[1], text: { id: f[2], en: f[3] }, notes: [], rows: [] });
    else if (mark === '>') point.notes.push({ id: f[0], en: f[1] });
    else if (mark === '-') point.rows.push({ jp: f[0], meaning: { id: f[1], en: f[2] } });
    else blocks.push({ type: 'read', jp: f[0], text: { id: f[1], en: f[2] } });
  }
  return { id, title: { id: title[0], en: title[1] }, summary: { id: summary[0], en: summary[1] }, blocks, quiz: questions };
}
