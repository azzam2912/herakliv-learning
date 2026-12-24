// Kana tables, romaji readings and the answer check for the kana drill.

const rows = (text) => text.trim().split('\n').map((line) => {
  const [key, ...cells] = line.trim().split(/\s+/);
  return { key, cells: cells.map((c) => (c === '-' ? null : c.split(':'))).map((c) => c && { h: c[0], r: c[1] }) };
});

export const BASIC = rows(`
  a あ:a い:i う:u え:e お:o
  k か:ka き:ki く:ku け:ke こ:ko
  s さ:sa し:shi す:su せ:se そ:so
  t た:ta ち:chi つ:tsu て:te と:to
  n な:na に:ni ぬ:nu ね:ne の:no
  h は:ha ひ:hi ふ:fu へ:he ほ:ho
  m ま:ma み:mi む:mu め:me も:mo
  y や:ya - ゆ:yu - よ:yo
  r ら:ra り:ri る:ru れ:re ろ:ro
  w わ:wa - - - を:o
  ん ん:n - - - -
`);

export const VOICED = rows(`
  g が:ga ぎ:gi ぐ:gu げ:ge ご:go
  z ざ:za じ:ji ず:zu ぜ:ze ぞ:zo
  d だ:da ぢ:ji づ:zu で:de ど:do
  b ば:ba び:bi ぶ:bu べ:be ぼ:bo
  p ぱ:pa ぴ:pi ぷ:pu ぺ:pe ぽ:po
`);

export const COMBO = rows(`
  ky きゃ:kya きゅ:kyu きょ:kyo
  sh しゃ:sha しゅ:shu しょ:sho
  ch ちゃ:cha ちゅ:chu ちょ:cho
  ny にゃ:nya にゅ:nyu にょ:nyo
  hy ひゃ:hya ひゅ:hyu ひょ:hyo
  my みゃ:mya みゅ:myu みょ:myo
  ry りゃ:rya りゅ:ryu りょ:ryo
  gy ぎゃ:gya ぎゅ:gyu ぎょ:gyo
  j じゃ:ja じゅ:ju じょ:jo
  by びゃ:bya びゅ:byu びょ:byo
  py ぴゃ:pya ぴゅ:pyu ぴょ:pyo
`);

export const toKatakana = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const toHiragana = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

// Other spellings people type for the same kana.
const ALIASES = {
  shi: ['si'], chi: ['ti'], tsu: ['tu'], fu: ['hu'], o: ['wo'], n: ['nn'],
  ji: ['zi', 'di'], zu: ['du', 'dzu'],
  sha: ['sya'], shu: ['syu'], sho: ['syo'], cha: ['tya'], chu: ['tyu'], cho: ['tyo'],
  ja: ['zya', 'jya'], ju: ['zyu', 'jyu'], jo: ['zyo', 'jyo'],
};

export function isReading(kana, typed) {
  const t = typed.trim().toLowerCase();
  if (kana.r === t) return true;
  // "wo" is only right for を, not for お.
  if (kana.r === 'o') return kana.h === 'を' && t === 'wo';
  return (ALIASES[kana.r] || []).includes(t);
}

const TO_KANA = new Map([...BASIC, ...VOICED, ...COMBO].flatMap((r) => r.cells.filter(Boolean))
  .flatMap((c) => [c.r, ...(ALIASES[c.r] || [])].map((r) => [r, c.h])).reverse()); // reversed: the first (common) kana wins
TO_KANA.delete('nn');
TO_KANA.delete('wo');
TO_KANA.set('wo', 'を');

/** Typed romaji → hiragana ("kaitta" → "かいった"). Returns null when something can't be read. */
export function fromRomaji(text) {
  const s = text.toLowerCase().replace(/[\s-]/g, '');
  let out = '';
  for (let i = 0; i < s.length;) {
    const rest = s.slice(i);
    if (/^([kstpgdbzjc])\1|^tch/.test(rest)) { out += 'っ'; i++; continue; }
    if (/^n(?:'|(?![aiueoy]))/.test(rest)) { out += 'ん'; i += rest[1] === "'" || /^nn(?![aiueoy])/.test(rest) ? 2 : 1; continue; }
    const len = [3, 2, 1].find((n) => TO_KANA.has(rest.slice(0, n)) && rest.length >= n);
    if (!len) return null;
    out += TO_KANA.get(rest.slice(0, len)); i += len;
  }
  return out;
}
