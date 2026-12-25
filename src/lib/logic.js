// Boolean expressions: parse, truth table, and the shortest sum of products (Quine-McCluskey).
// Operators, strongest first: ~ or ! or a trailing ', then & (also *), then ^, then | (also +).

export function parseLogic(text) {
  const tokens = text.match(/[A-Za-z_]\w*|[01]|[~!'&*^|+()]|\S/g) || [];
  const vars = new Set();
  let i = 0;
  const error = (code) => { throw Object.assign(new Error(code), { code, at: tokens[i] ?? '' }); };
  const atom = () => {
    const t = tokens[i];
    if (t === undefined) error('end');
    let node;
    if (t === '~' || t === '!') { i++; const x = atom(); return (v) => !x(v); }
    if (t === '(') { i++; node = or(); if (tokens[i] !== ')') error('paren'); i++; }
    else if (/^[A-Za-z_]/.test(t)) { i++; vars.add(t); node = (v) => v[t]; }
    else if (t === '0' || t === '1') { i++; node = () => t === '1'; }
    else error('token');
    while (tokens[i] === "'") { i++; const x = node; node = (v) => !x(v); }
    return node;
  };
  const chain = (next, ops, f) => () => {
    let a = next();
    while (ops.includes(tokens[i])) { i++; const [x, y] = [a, next()]; a = (v) => f(x(v), y(v)); }
    return a;
  };
  const and = chain(atom, '&*', (a, b) => a && b);
  const xor = chain(and, '^', (a, b) => a !== b);
  const or = chain(xor, '|+', (a, b) => a || b);
  const f = or();
  if (i < tokens.length) error('token');
  return { f, vars: [...vars].sort() };
}

/** Output bit for every row; the first variable is the most significant bit of the row number. */
export const truthTable = (f, vars) => Array.from({ length: 2 ** vars.length }, (_, r) => Number(Boolean(f(Object.fromEntries(vars.map((v, k) => [v, Boolean((r >> (vars.length - 1 - k)) & 1)]))))));

const ones = (x) => { let n = 0; for (; x; x &= x - 1) n++; return n; };

/** Shortest sum of products, as [value, mask] terms; mask bits are the variables that dropped out. */
export function minimise(table) {
  const minterms = table.flatMap((b, r) => (b ? [r] : []));
  let level = new Map(minterms.map((m) => [`${m},0`, [m, 0]]));
  const primes = [];
  while (level.size) {
    const next = new Map(); const used = new Set();
    const all = [...level.entries()];
    for (let a = 0; a < all.length; a++) for (let b = a + 1; b < all.length; b++) {
      const [[ka, [va, ma]], [kb, [vb, mb]]] = [all[a], all[b]];
      const d = va ^ vb;
      if (ma !== mb || ones(d) !== 1) continue;
      used.add(ka).add(kb);
      next.set(`${va & vb},${ma | d}`, [va & vb, ma | d]);
    }
    all.forEach(([k, t]) => { if (!used.has(k)) primes.push(t); });
    level = next;
  }
  const covers = ([v, m], x) => (x & ~m) === v;
  // Exact cover by growing size: at most 5 variables, so the search stays small.
  const literals = (ts) => ts.reduce((n, [, m]) => n + Math.log2(table.length) - ones(m), 0);
  let best = null;
  const search = (left, chosen) => {
    if (best && chosen.length >= best.length && left.length) return;
    if (!left.length) {
      if (!best || chosen.length < best.length || (chosen.length === best.length && literals(chosen) < literals(best))) best = chosen;
      return;
    }
    primes.filter((t) => covers(t, left[0])).forEach((t) => search(left.filter((x) => !covers(t, x)), [...chosen, t]));
  };
  search(minterms, []);
  return best;
}

export function showTerms(terms, vars) {
  if (!terms.length) return '0';
  const n = vars.length;
  const one = ([v, m]) => vars.flatMap((name, k) => { const bit = 1 << (n - 1 - k); return m & bit ? [] : [v & bit ? name : `~${name}`]; }).join(' & ') || '1';
  return terms.map(one).map((s) => (terms.length > 1 && s.includes('&') ? `(${s})` : s)).join(' | ');
}
