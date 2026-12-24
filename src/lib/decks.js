// Review decks. A card is { id, front, reading, meaning, say }; front may hold furigana markup
// (shown only on the answer side, as `reading`).
import { BASIC, VOICED, COMBO, toKatakana } from './kana.js';
import { plain, reading } from './ruby.js';
import { PHRASES } from '../data/nihongo/phrases.js';
import { WORDS, KANJI } from '../data/nihongo/words.js';

const kana = [...BASIC, ...VOICED, ...COMBO].flatMap((r) => r.cells.filter(Boolean));
const kanaDeck = (prefix, convert) => kana.map((c) => ({ id: `${prefix}:${c.h}`, front: convert(c.h), romaji: c.r, say: convert(c.h) }));
const textDeck = (groups) => groups.flatMap((g) => g.items).map((x) => ({
  id: x.id, front: plain(x.jp), reading: reading(x.jp) === plain(x.jp) ? '' : reading(x.jp), romaji: x.romaji, meaning: x.meaning, say: plain(x.jp),
}));

/** One theme from the words page as its own small deck. It shares its cards with the level deck. */
export const themeDeck = (id) => {
  const g = WORDS.find((x) => x.id === id);
  return g && { id: `theme-${id}`, title: g.title, cards: textDeck([g]) };
};

export const DECKS = [
  { id: 'hiragana', cards: kanaDeck('hira', (s) => s) },
  { id: 'katakana', cards: kanaDeck('kata', toKatakana) },
  { id: 'phrases', cards: textDeck(PHRASES) },
  // The N5 decks keep the plain ids they had when they were the only ones.
  ...['n5', 'n4', 'n3'].flatMap((level) => [
    { id: level === 'n5' ? 'words' : `words-${level}`, cards: textDeck(WORDS.filter((g) => g.level === level)) },
    { id: level === 'n5' ? 'kanji' : `kanji-${level}`, cards: KANJI.filter((k) => k.level === level).map((k) => ({
      id: k.id, front: k.k, meaning: k.meaning, reading: [k.on, k.kun].filter(Boolean).join('　'), example: k.example, say: plain(k.example.jp),
    })) },
  ]),
];
