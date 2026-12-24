// Random JLPT-style questions. Each is a quiz item ({ q, options, answer, why }) plus `lesson`,
// the lesson it came from, for grammar.
import { parseRuby, plain, reading } from './ruby.js';
import { NIHONGO_LESSONS } from '../data/nihongo/lessons.js';
import { KANJI, WORDS } from '../data/nihongo/words.js';

const shuffle = (xs, rng) => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const VOICE = new Map([...'かがきぎくぐけげこごさざしじすずせぜそぞただてでとど'].map((c, i, all) => [c, all[i ^ 1]]));
const O_ROW = 'おこごそぞとどのほぼぽもよろょうくぐすずつぬふぶぷむゆるゅ';

/** Near misses of a reading, the way the exam makes them: vowel length, voicing, small っ. */
export function nearMisses(kana) {
  const out = new Set();
  const c = [...kana];
  c.forEach((x, i) => {
    const swap = (y) => out.add([...c.slice(0, i), y, ...c.slice(i + 1)].join(''));
    if (x === 'う' && i > 0 && O_ROW.includes(c[i - 1])) swap('');
    if (O_ROW.includes(x) && x !== 'う' && c[i + 1] !== 'う' && !'ゃゅょっ'.includes(c[i + 1] || '-')) swap(`${x}う`);
    if (VOICE.has(x)) swap(VOICE.get(x));
    if (x === 'っ') swap('');
    if (x === 'ょ') swap('ゅ');
    if (x === 'ゅ') swap('ょ');
    if (i > 0 && 'かきくけこたてと'.includes(x) && !'っん'.includes(c[i - 1])) swap(`っ${x}`);
  });
  out.delete(kana);
  return [...out];
}

const choice = (right, wrong, rng) => {
  const options = shuffle([right, ...wrong], rng);
  return { options, answer: options.indexOf(right) };
};

function readingQuestion(k, ask, rng) {
  const parts = parseRuby(k.example.jp);
  const right = reading(k.example.jp);
  const wrong = new Set();
  parts.forEach((part, i) => part.rt && nearMisses(part.rt).forEach((m) => wrong.add(parts.map((x, j) => (j === i ? m : x.rt || x.base)).join(''))));
  wrong.delete(right);
  const picks = shuffle([...wrong], rng).slice(0, 3);
  // Too short to bend three ways: fill up with readings of other words.
  for (const other of shuffle(KANJI, rng)) {
    if (picks.length === 3) break;
    const r = reading(other.example.jp);
    if (r !== right && !picks.includes(r)) picks.push(r);
  }
  return { q: ask(plain(k.example.jp)), ...choice(right, picks, rng), why: { id: `${k.example.jp}: ${k.example.meaning.id}`, en: `${k.example.jp}: ${k.example.meaning.en}` } };
}

function meaningQuestion(x, pool, ask, rng) {
  const others = [];
  for (const { meaning } of shuffle(pool, rng)) {
    if (others.length === 3) break;
    if ([x.meaning, ...others].every((m) => m.id !== meaning.id && m.en !== meaning.en)) others.push(meaning);
  }
  return { q: ask(plain(x.jp)), ...choice(x.meaning, others, rng), why: { id: `${x.jp}: ${x.meaning.id}`, en: `${x.jp}: ${x.meaning.en}` } };
}

/** `type` is grammar, reading or vocab; `ask` holds { reading, vocab }: word → { id, en }. */
export function dealJlpt(level, type, ask, rng = Math.random, n = 10) {
  if (type === 'grammar') {
    // Questions about a passage make no sense away from it.
    const pool = NIHONGO_LESSONS.filter((l) => l.level === level && !l.blocks.some((b) => b.type === 'read'));
    return shuffle(pool.flatMap((l) => l.quiz.map((q) => ({ ...q, lesson: l }))), rng).slice(0, n);
  }
  if (type === 'reading') return shuffle(KANJI.filter((k) => k.level === level), rng).slice(0, n).map((k) => readingQuestion(k, ask.reading, rng));
  const pool = WORDS.filter((g) => g.level === level).flatMap((g) => g.items);
  return shuffle(pool, rng).slice(0, n).map((x) => meaningQuestion(x, pool, ask.vocab, rng));
}
