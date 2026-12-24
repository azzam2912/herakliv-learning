// Verb conjugation in hiragana. kind: 'u' (consonant stem), 'ru' (vowel stem), 'suru', 'kuru'.

const ROWS = ['うあいえおっ', 'くかきけこい', 'ぐがぎげごい', 'すさしせそし', 'つたちてとっ', 'ぬなにねのん', 'ぶばびべぼん', 'むまみめもん', 'るらりれろっ'];
const COL = { u: 0, a: 1, i: 2, e: 3, o: 4, te: 5 };

export const FORMS = ['masu', 'nai', 'te', 'ta', 'tai', 'ba', 'volitional', 'potential', 'passive', 'causative', 'causativePassive', 'imperative'];

/** Verb stem in the given column of the kana chart: 書く, 'a' → 書か. */
function shift(verb, col) {
  const row = ROWS.find((r) => r[0] === verb.slice(-1));
  if (col === 'a' && row[0] === 'う') return `${verb.slice(0, -1)}わ`; // the old w reappears before a
  return verb.slice(0, -1) + row[COL[col]];
}

function te(verb, a = false) {
  if (/^いく$/.test(verb)) return a ? 'いった' : 'いって'; // the one exception
  const stem = shift(verb, 'te');
  return stem + (/[ぐぬぶむ]$/.test(verb) ? (a ? 'だ' : 'で') : (a ? 'た' : 'て'));
}

export function conjugate(verb, kind, form) {
  if (kind === 'suru' || kind === 'kuru') {
    const base = verb.slice(0, -2);
    const s = kind === 'suru';
    return base + {
      masu: s ? 'します' : 'きます', nai: s ? 'しない' : 'こない', te: s ? 'して' : 'きて', ta: s ? 'した' : 'きた', tai: s ? 'したい' : 'きたい',
      ba: s ? 'すれば' : 'くれば', volitional: s ? 'しよう' : 'こよう', potential: s ? 'できる' : 'こられる', passive: s ? 'される' : 'こられる',
      causative: s ? 'させる' : 'こさせる', causativePassive: s ? 'させられる' : 'こさせられる', imperative: s ? 'しろ' : 'こい',
    }[form];
  }
  if (kind === 'ru') {
    return verb.slice(0, -1) + {
      masu: 'ます', nai: 'ない', te: 'て', ta: 'た', tai: 'たい', ba: 'れば', volitional: 'よう', potential: 'られる', passive: 'られる',
      causative: 'させる', causativePassive: 'させられる', imperative: 'ろ',
    }[form];
  }
  switch (form) {
    case 'masu': return `${shift(verb, 'i')}ます`;
    case 'nai': return verb === 'ある' ? 'ない' : `${shift(verb, 'a')}ない`;
    case 'te': return te(verb);
    case 'ta': return te(verb, true);
    case 'tai': return `${shift(verb, 'i')}たい`;
    case 'ba': return `${shift(verb, 'e')}ば`;
    case 'volitional': return `${shift(verb, 'o')}う`;
    case 'potential': return `${shift(verb, 'e')}る`;
    case 'passive': return `${shift(verb, 'a')}れる`;
    case 'causative': return `${shift(verb, 'a')}せる`;
    // 書かされる is the usual form; verbs in す only have 話させられる.
    case 'causativePassive': return `${shift(verb, 'a')}${verb.endsWith('す') ? 'せられる' : 'される'}`;
    case 'imperative': return shift(verb, 'e');
    default: throw new Error(form);
  }
}

/** Other accepted answers, e.g. the long causative-passive 書かせられる. */
export function alternatives(verb, kind, form) {
  if (form === 'causativePassive' && kind === 'u' && !verb.endsWith('す')) return [`${shift(verb, 'a')}せられる`];
  if (form === 'potential' && kind === 'ru') return [`${verb.slice(0, -1)}れる`]; // ら抜き, everyday speech
  if (form === 'potential' && kind === 'kuru') return ['これる'];
  return [];
}
