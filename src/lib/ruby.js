// Furigana markup: "{水|みず}を ください". Helpers to split it, strip it, or read it.

/** "{水|みず}を" → [{ base: '水', rt: 'みず' }, { base: 'を' }] */
export function parseRuby(s) {
  const out = [];
  let last = 0;
  for (const m of s.matchAll(/\{([^|{}]+)\|([^|{}]+)\}/g)) {
    if (m.index > last) out.push({ base: s.slice(last, m.index) });
    out.push({ base: m[1], rt: m[2] });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ base: s.slice(last) });
  return out;
}

export const plain = (s) => parseRuby(s).map((p) => p.base).join('');
export const reading = (s) => parseRuby(s).map((p) => p.rt || p.base).join('');
