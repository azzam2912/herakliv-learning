// The searchable grammar index: every `g` point in the lessons, plus the patterns that the older
// prose lessons explain without a `g` block.
import { NIHONGO_LESSONS } from './lessons.js';

// [pattern, arti, meaning, lesson id]
const IN_PROSE = [
  ['A は B です', 'A itu B', 'A is B', 'kalimat-pertama'], ['〜ですか', 'bertanya', 'asking a question', 'kalimat-pertama'], ['〜じゃないです', 'bukan', 'is not', 'kalimat-pertama'],
  ['N の N', 'milik, dari', "of, 's", 'kalimat-pertama'], ['これ・それ・あれ・どれ', 'ini, itu, yang mana', 'this, that, which', 'ini-itu'], ['〜も', 'juga', 'also', 'ini-itu'],
  ['〜があります・います', 'ada', 'there is', 'ada'], ['〜ます・ません・ました・ませんでした', 'bentuk sopan kata kerja', 'polite verb forms', 'kata-kerja'], ['を・に・で・と', 'partikel dasar', 'basic particles', 'kata-kerja'],
  ['い・な', 'dua jenis kata sifat', 'the two kinds of adjective', 'kata-sifat'], ['〜が{好|す}きです', 'suka', 'like', 'kata-sifat'], ['〜てください', 'tolong', 'please do', 'bentuk-te'],
  ['〜ています', 'sedang, keadaan', 'be doing, resulting state', 'bentuk-te'], ['〜てもいいですか', 'boleh nggak', 'may I', 'bentuk-te'], ['〜てはいけません', 'nggak boleh', 'must not', 'bentuk-te'],
  ['〜たいです', 'ingin melakukan', 'want to do', 'mau-ajak'], ['〜が{欲|ほ}しいです', 'ingin benda', 'want a thing', 'mau-ajak'], ['〜ませんか・〜ましょう', 'mengajak', 'inviting', 'mau-ajak'],
  ['〜と{思|おも}う・〜と{言|い}う', 'berpikir bahwa, berkata bahwa', 'think that, say that', 'bentuk-biasa'], ['〜か・〜かどうか', 'pertanyaan di dalam kalimat, apakah', 'whether, embedded question', 'bentuk-biasa'],
  ['は・が', 'topik lawan subjek', 'topic versus subject', 'wa-ga'], ['〜てある', 'sudah dilakukan dan hasilnya tetap', 'has been done and remains so', 'aspek'], ['まだ〜ていない', 'belum', 'not yet', 'aspek'],
  ['〜てみる', 'mencoba', 'try doing', 'kata-kerja-bantu'], ['〜ておく', 'sekalian, untuk nanti', 'do in advance', 'kata-kerja-bantu'], ['〜てしまう', 'telanjur, habis', 'end up, finish', 'kata-kerja-bantu'],
  ['〜ていく・〜てくる', 'arah dan perubahan', 'direction and change', 'kata-kerja-bantu'], ['〜の・〜こと', 'mengubah kalimat jadi benda', 'nominaliser', 'klausa-relatif'], ['〜のは〜だ', 'yang ... adalah', 'cleft sentence', 'klausa-relatif'],
  ['〜と・〜ば・〜たら・〜なら', 'kalau, pengandaian', 'if, conditionals', 'pengandaian'], ['〜てあげる・〜てくれる・〜てもらう', 'memberi dan menerima bantuan', 'giving and receiving favours', 'memberi-menerima'],
  ['〜のだ・〜んです', 'menjelaskan', 'explaining', 'penjelasan'], ['〜のに', 'padahal', 'even though', 'penjelasan'],
  ['〜そうだ・〜ようだ・〜らしい・〜みたい', 'katanya, sepertinya', 'hearsay and appearance', 'modalitas'], ['〜はずだ', 'seharusnya, mestinya', 'should be, expected', 'modalitas'], ['〜かもしれない', 'mungkin', 'might', 'modalitas'],
  ['〜(ら)れる (pasif)', 'di-, ke-an', 'passive', 'pasif'], ['〜(さ)せる', 'menyuruh, membiarkan', 'causative: make, let', 'kausatif'], ['〜(さ)せられる', 'terpaksa, disuruh', 'causative-passive: be made to', 'kausatif'],
  ['お〜になる・お〜する', 'bentuk hormat dan rendah hati', 'honorific and humble forms', 'keigo'],
];

const byId = new Map(NIHONGO_LESSONS.map((l) => [l.id, l]));
const entry = (lesson, pattern, text, at) => ({ level: lesson.level, lesson: lesson.id, title: lesson.title, pattern, text, at });
const found = [
  ...IN_PROSE.map(([pattern, id, en, lesson]) => entry(byId.get(lesson), pattern, { id, en }, null)),
  // The script and greeting lessons use the same block for things that are not grammar.
  ...NIHONGO_LESSONS.filter((l) => !['tulisan', 'salam'].includes(l.id)).flatMap((l) => l.blocks.flatMap((b, i) => (b.type === 'g' ? [entry(l, b.pattern, b.text, `s${i}`)] : []))),
];
/** In lesson order. */
export const GRAMMAR = NIHONGO_LESSONS.flatMap((l) => found.filter((g) => g.lesson === l.id));
