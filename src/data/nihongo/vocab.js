// Vocabulary per JLPT level, on top of the themed N5 lists in words.js. The words are in vocab-n5.js,
// vocab-n4.js and vocab-n3.js. Which word belongs to which level follows Jonathan Waller's JLPT lists
// (tanos.co.uk, CC BY), credited on the words page; the meanings are written for this site.
//   = id | Judul | Title      starts a group;   word|arti|meaning
// In a word, "漢字:かんじ" is a reading and "+" joins parts: 忘:わす+れる.
// Card ids come from the group id and the word itself, so words may move inside a group but
// must not change group.

import N5 from './vocab-n5.js';
import N4 from './vocab-n4.js';
import N3 from './vocab-n3.js';

const markup = (s) => s.split('+').map((x) => x.replace(/^(.+):(.+)$/, '{$1|$2}')).join('');
const parse = (level, text) => {
  const groups = [];
  for (const line of text.trim().split('\n')) {
    if (line.startsWith('= ')) {
      const [id, ind, en] = line.slice(2).split(' | ');
      groups.push({ id, level, title: { id: ind, en }, rows: [] });
    } else {
      const f = line.split('|');
      if (f.length !== 3) throw new Error(`vocab: ${line}`);
      groups.at(-1).rows.push({ jp: markup(f[0]), meaning: { id: f[1], en: f[2] } });
    }
  }
  return groups;
};
export const MORE_WORDS = [...parse('n5', N5), ...parse('n4', N4), ...parse('n3', N3)];
