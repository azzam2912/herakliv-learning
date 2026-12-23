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

export const DECKS = [
  { id: 'hiragana', cards: kanaDeck('hira', (s) => s) },
  { id: 'katakana', cards: kanaDeck('kata', toKatakana) },
  { id: 'phrases', cards: textDeck(PHRASES) },
  { id: 'words', cards: textDeck(WORDS) },
  { id: 'kanji', cards: KANJI.map((k) => ({
    id: k.id, front: k.k, meaning: k.meaning, reading: [k.on, k.kun].filter(Boolean).join('　'), example: k.example, say: plain(k.example.jp),
  })) },
];
