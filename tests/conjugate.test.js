import test from 'node:test';
import assert from 'node:assert/strict';
import { conjugate, FORMS } from '../src/lib/conjugate.js';
import { fromRomaji } from '../src/lib/kana.js';
import { reading } from '../src/lib/ruby.js';
import { VERBS } from '../src/data/nihongo/verbs.js';

// Columns in the order of FORMS.
const TABLE = `
かく u かきます かかない かいて かいた かきたい かけば かこう かける かかれる かかせる かかされる かけ
いく u いきます いかない いって いった いきたい いけば いこう いける いかれる いかせる いかされる いけ
およぐ u およぎます およがない およいで およいだ およぎたい およげば およごう およげる およがれる およがせる およがされる およげ
はなす u はなします はなさない はなして はなした はなしたい はなせば はなそう はなせる はなされる はなさせる はなさせられる はなせ
まつ u まちます またない まって まった まちたい まてば まとう まてる またれる またせる またされる まて
しぬ u しにます しなない しんで しんだ しにたい しねば しのう しねる しなれる しなせる しなされる しね
あそぶ u あそびます あそばない あそんで あそんだ あそびたい あそべば あそぼう あそべる あそばれる あそばせる あそばされる あそべ
よむ u よみます よまない よんで よんだ よみたい よめば よもう よめる よまれる よませる よまされる よめ
かう u かいます かわない かって かった かいたい かえば かおう かえる かわれる かわせる かわされる かえ
かえる u かえります かえらない かえって かえった かえりたい かえれば かえろう かえれる かえられる かえらせる かえらされる かえれ
たべる ru たべます たべない たべて たべた たべたい たべれば たべよう たべられる たべられる たべさせる たべさせられる たべろ
けいさんする suru けいさんします けいさんしない けいさんして けいさんした けいさんしたい けいさんすれば けいさんしよう けいさんできる けいさんされる けいさんさせる けいさんさせられる けいさんしろ
くる kuru きます こない きて きた きたい くれば こよう こられる こられる こさせる こさせられる こい
`;

test('conjugation tables', () => {
  for (const line of TABLE.trim().split('\n')) {
    const [verb, kind, ...want] = line.split(' ');
    assert.deepEqual(FORMS.map((f) => conjugate(verb, kind, f)), want, verb);
  }
});

test('every drill verb conjugates into every form', () => {
  for (const v of VERBS) for (const f of FORMS) assert.match(conjugate(reading(v.jp), v.kind, f), /^[ぁ-ゖ]+$/, `${v.jp} ${f}`);
});

test('romaji answers', () => {
  const cases = { matte: 'まって', matta: 'まった', shinda: 'しんだ', "kon'ya": 'こんや', yonnin: 'よんにん', benkyousuru: 'べんきょうする', macchi: 'まっち', matchi: 'まっち', oyoide: 'およいで', konnichiha: 'こんにちは', sinai: 'しない', kaou: 'かおう', hanasaserareru: 'はなさせられる', tsukatte: 'つかって', onna: 'おんな', chotto: 'ちょっと', jibun: 'じぶん', shinnai: 'しんない' };
  for (const [r, k] of Object.entries(cases)) assert.equal(fromRomaji(r), k, r);
  assert.equal(fromRomaji('xq'), null);
});
