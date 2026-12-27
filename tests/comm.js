// Second calculations for the digital communication exams and practice problems, used by signals.test.js: codes are
// listed word by word, receivers and protocols are run, probabilities are integrated or summed over all cases.
const { PI, abs, atan2, cos, exp, hypot, log, log10, log2, max, min, sin, sqrt } = Math;
const deg = 180 / PI;
const area = (g, a, b, n = 4000) => { const h = (b - a) / n; let s = g(a) + g(b); for (let i = 1; i < n; i++) s += g(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const cross = (f, a, b) => { const up = f(b) > 0; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(m) > 0 === up) b = m; else a = m; } return (a + b) / 2; };
const best = (f, a, b) => { for (let i = 0; i < 90; i++) { const [u, v] = [a + (b - a) * 0.382, a + (b - a) * 0.618]; if (f(u) < f(v)) b = v; else a = u; } return (a + b) / 2; };
const gauss = (x, m = 0, v = 1) => exp(-((x - m) ** 2) / (2 * v)) / sqrt(2 * PI * v);
/** Chance that a Gaussian of mean m and variance v exceeds x, by integrating its density. */
const above = (x, m = 0, v = 1) => area((u) => gauss(u, m, v), x, max(x, m) + 14 * sqrt(v), 8000);
const dB = (x) => 10 * log10(x);
const H = (ps) => -ps.reduce((s, p) => s + (p > 0 ? p * log2(p) : 0), 0);
const words = (n) => Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, k) => (i >> (n - 1 - k)) & 1));
const ones = (w) => w.reduce((s, v) => s + v, 0);
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const wrongMajority = (n, p) => words(n).filter((w) => ones(w) > n / 2).reduce((s, w) => s + p ** ones(w) * (1 - p) ** (n - ones(w)), 0);

/** Least mean length of a D-ary prefix code: every choice of lengths up to `top` that satisfies Kraft. */
const shortest = (ps, D, top) => { let low = Infinity; const go = (i, room, sum) => { if (sum >= low) return; if (i === ps.length) { low = sum; return; } for (let l = 1; l <= top; l++) if (D ** -l <= room + 1e-12) go(i + 1, room - D ** -l, sum + l * ps[i]); }; go(0, 1, 0); return low; };
/** Pascal's row n in whole numbers. */
const row = (n) => { let r = [1n]; for (let i = 0; i < n; i++) r = [1n, ...r.slice(1).map((v, k) => v + r[k]), 1n]; return r; };
const bitsFor = (count) => (count - 1n).toString(2).length;
/** Entropy of the last symbol of n, given all before it, for a two-state chain that starts anywhere. */
const chain = (a, b, n) => { let pi = [0.5, 0.5]; for (let i = 0; i < 4000; i++) pi = [pi[0] * a + pi[1] * (1 - b), pi[0] * (1 - a) + pi[1] * b]; const P = [[a, 1 - a], [1 - b, b]]; const block = (m) => H(words(m).map((w) => w.slice(1).reduce((s, v, i) => s * P[w[i]][v], pi[w[0]]))); return { pi, P, last: block(n) - block(n - 1) }; };
const lz = (text) => { const seen = []; let n = 0; while (text) { let k = 1; while (k < text.length && seen.includes(text.slice(0, k))) k++; seen.push(text.slice(0, k)); text = text.slice(k); n++; } return n; };

const tri = (x) => max(0, 1 - abs(x));
/** Mean squared error of the density f on [lo, hi] for points a, each x going to the nearest. */
const cost = (f, a, lo, hi) => { const s = [...a].sort((u, v) => u - v); const e = [lo, ...s.slice(1).map((v, i) => (v + s[i]) / 2), hi]; return s.reduce((t, v, i) => { const mid = e[i] < 0 && e[i + 1] > 0 ? [e[i], 0, e[i + 1]] : [e[i], e[i + 1]]; return t + mid.slice(1).reduce((q, u, k) => q + area((x) => (x - v) ** 2 * f(x), mid[k], u, 100), 0); }, 0); };
/** The two best positive points of a symmetric four-point quantiser, by searching. */
const four = (() => { let [p, q] = [0.2, 0.6]; for (let i = 0; i < 60; i++) { p = best((v) => cost(tri, [-q, -v, v, q], -1, 1), 0.01, q); q = best((v) => cost(tri, [-v, -p, p, v], -1, 1), p, 1); } return [p, q]; })();

/** Rank of real vectors by elimination. */
const rank = (vs) => { const m = vs.map((v) => [...v]); let r = 0; for (let c = 0; c < m[0].length; c++) { const p = m.findIndex((v, i) => i >= r && abs(v[c]) > 1e-9); if (p < 0) continue; [m[r], m[p]] = [m[p], m[r]]; m.forEach((v, i) => { if (i > r) { const f = v[c] / m[r][c]; v.forEach((_, k) => { v[k] -= f * m[r][k]; }); } }); r++; } return r; };
const S = [[1, 1, 0], [0, 1, 1], [1, 0, -1], [1, 1, 1]];
/** Least error energy of g on [0, 3] over x s1 + y s2. */
const miss = (g) => { const e = (x, y) => [0, 1, 2].reduce((s, k) => s + area((t) => (g(t, k) - x * S[0][k] - y * S[1][k]) ** 2, k, k + 1, 20), 0); const inner = (x) => { const y = best((v) => e(x, v), -5, 5); return e(x, y); }; return inner(best(inner, -5, 5)); };
/** Raised cosine pulse at t (T = 1) from its spectrum. */
const pulse = (t, al) => { const edge = [0, (1 - al) / 2, (1 + al) / 2]; return 2 * area((v) => cos(2 * PI * v * t), 0, edge[1]) + 2 * area((v) => 0.5 * (1 + cos((PI / al) * (v - edge[1]))) * cos(2 * PI * v * t), edge[1], edge[2]); };
const grid = (L) => { const c = Array.from({ length: L }, (_, i) => 2 * i + 1 - L); return c.flatMap((x) => c.map((y) => [x, y])); };
const mean = (xs) => xs.reduce((s, v) => s + v, 0) / xs.length;
const energy = (pts) => mean(pts.map((p) => dot(p, p)));
const nearest = (pts, r) => pts.reduce((b, p) => (hypot(p[0] - r[0], p[1] - r[1]) < hypot(b[0] - r[0], b[1] - r[1]) - 1e-12 ? p : b));
const closest = (pts) => { let d = Infinity; pts.forEach((p, i) => pts.slice(0, i).forEach((q) => { d = min(d, hypot(...p.map((v, k) => v - q[k]))); })); return d; };
/** Smallest turn in degrees after which the corner of an L x L grid is taken for another point. */
const survives = (L) => { const pts = grid(L); const c = [L - 1, L - 1]; return cross((t) => (nearest(pts, [c[0] * cos(t / deg) - c[1] * sin(t / deg), c[0] * sin(t / deg) + c[1] * cos(t / deg)]) === nearest(pts, c) ? -1 : 1), 0, 44.9); };
/** Low-pass part of a product of two waves over many whole periods. */
const beat = (f, g) => mean(Array.from({ length: 720 }, (_, i) => f((2 * PI * i) / 720) * g((2 * PI * i) / 720)));

/** Convolutional code with the given taps [now, one before, two before]; two zeros close it. */
const convolve = (taps, bits) => { const u = [0, 0, ...bits, 0, 0]; return u.slice(2).flatMap((_, k) => taps.map((t) => (t[0] * u[k + 2] + t[1] * u[k + 1] + t[2] * u[k]) % 2)); };
const A75 = [[1, 1, 1], [1, 0, 1]]; const B775 = [[1, 1, 1], [1, 1, 1], [1, 0, 1]];
const decode = (got, n) => words(n).map((w) => [convolve(A75, w).reduce((s, v, i) => s + (v !== got[i]), 0), parseInt(w.join(''), 2)]).sort((a, b) => a[0] - b[0])[0][1];
/** Messages that start and end with 1 and never hold two zeros in a row are the paths that leave 00 once. */
const single = (n) => Array.from({ length: n }, (_, i) => words(i + 1)).flat().filter((w) => w[0] && w[w.length - 1] && !w.join('').includes('00'));
/** Remainder by a feedback shift register, one bit at a time. */
const register = (data, g) => { const r = g.length - 1; const reg = Array(r).fill(0); for (const c of data) { const top = reg[0] ^ Number(c); reg.shift(); reg.push(0); if (top) for (let i = 0; i < r; i++) reg[i] ^= Number(g[i + 1]); } return parseInt(reg.join(''), 2); };
const syndrome = (word) => [1, 2, 4, 8].every((c) => word.reduce((s, b, i) => s ^ (b && (i + 1) & c ? 1 : 0), 0) === 0);
const repair = (word) => word.findIndex((_, i) => syndrome(word.map((b, k) => (k === i ? b ^ 1 : b)))) + 1;
let seed = 1; const rand = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };

const spanC = words(3).map((c) => [0, 1, 2, 3, 4, 5].map((k) => (c[0] * +'100110'[k] + c[1] * +'010011'[k] + c[2] * +'001101'[k]) % 2));
const hamming7 = words(7).filter((w) => [1, 2, 4].every((c) => w.reduce((s, b, i) => s ^ (b && (i + 1) & c ? 1 : 0), 0) === 0));
/** The hijacked wires protocol for a message of 1024 bits, with an intruder writing at random. Returns packets used. */
const hijack = (() => {
  const bad = new Set(); while (bad.size < 15) bad.add(Math.floor(rand() * 31)); const good = Array.from({ length: 31 }, (_, i) => i).filter((i) => !bad.has(i));
  const next = good.map((g, i) => (good[(i + 1) % 16] - g + 31) % 31); const text = Array.from({ length: 1024 }, () => (rand() < 0.5 ? 0 : 1));
  const wires = Array.from({ length: 31 }, () => []); good.forEach((g, i) => wires[g].push(...Array(next[i] - 1).fill(0), 1)); const pointer = good.reduce((s, g) => s + wires[g].length, 0);
  let queue = [...text, 1]; let rows = 0; while (queue.length) { for (const g of good) if (wires[g].length === rows && queue.length) wires[g].push(queue.shift()); rows++; }
  rows = max(rows, ...good.map((g) => wires[g].length)); for (const i of bad) wires[i] = Array.from({ length: rows }, () => (rand() < 0.5 ? 0 : 1)); for (const g of good) while (wires[g].length < rows) wires[g].push(0);
  const to = wires.map((w, i) => (w.includes(1) ? (i + w.indexOf(1) + 1) % 31 : -1)); const loop = (i) => { const seen = [i]; let j = to[i]; while (j >= 0 && j !== i && seen.length < 32) { seen.push(j); j = to[j]; } return j === i ? seen : []; };
  const found = [...Array(31).keys()].map(loop).find((l) => l.length === 16).sort((a, b) => a - b); const out = [];
  for (let k = 0; k < rows; k++) for (const g of found) if (k > wires[g].indexOf(1)) out.push(wires[g][k]);
  const end = out.lastIndexOf(1); return { rows, pointer, ok: out.slice(0, end).join('') === text.join('') };
})();
const rounds = (g) => { let s = 0; let q = 1; for (let n = 1; n < 400; n++) { s += q * 0.98 * g(n); q *= 0.02; } return s; };
const ratioRC = (x) => { const v = area((t) => x * exp(-x * t), 0, 1); return (2 * v * v) / (2 * area((t) => (x * exp(-x * t)) ** 2, 0, 60 / x, 20000)); };
const qamError = (L, es) => { const sigma2 = energy(grid(L)) / es / 2; const c = Array.from({ length: L }, (_, i) => 2 * i + 1 - L); const right = mean(c.map((x, i) => 1 - (i ? above(1, 0, sigma2) : 0) - (i < L - 1 ? above(1, 0, sigma2) : 0))); return 1 - right * right; };

export const COMM_SECOND = {
  'kd-x-sensor': [
    () => { const joint = [0.2 * 0.92, 0.8 * 0.08]; return joint[0] / (joint[0] + joint[1]); }, () => [0, 1].reduce((s, y) => s + min(0.05 * (y ? 0.92 : 0.08), 0.95 * (y ? 0.08 : 0.92)), 0),
    () => cross((p) => p * 0.92 - (1 - p) * 0.08, 0, 1), () => wrongMajority(3, 0.08), () => { let n = 1; while (wrongMajority(n, 0.08) > 1e-4) n += 2; return n; }],
  'kd-x-huffman': [
    () => { const p = [0.32, 0.24, 0.18, 0.13, 0.08, 0.05]; return p.reduce((s, v) => s + (v * log(1 / v)) / log(2), 0); }, () => shortest([0.32, 0.24, 0.18, 0.13, 0.08, 0.05], 2, 5), () => shortest([0.32, 0.24, 0.18, 0.13, 0.08, 0.05], 3, 4),
    () => mean(['00', '01', '10', '110', '1110', '1111'].map((w) => w.length)), () => words(6).filter((w) => !['00', '01', '100', '101', '1100'].some((c) => w.join('').startsWith(c))).length],
  'kd-x-tipikal': [
    () => H([0.2, 0.8]), () => -100 * log2(max(0.2, 0.8)), () => { const m = H([0.2, 0.8]); return (0.2 * (-log2(0.2) - m) ** 2 + 0.8 * (-log2(0.8) - m) ** 2) / (0.05 ** 2 * 0.01); },
    () => bitsFor(row(100).slice(0, 29).reduce((s, v) => s + v)), () => { let d = [1]; for (let i = 0; i < 100; i++) d = Array.from({ length: d.length + 1 }, (_, k) => (d[k] || 0) * 0.8 + (d[k - 1] || 0) * 0.2); return 100 * d.slice(29).reduce((s, v) => s + v); }],
  'kd-x-hujan': [
    () => chain(0.9, 0.6, 2).pi[1], () => chain(0.9, 0.6, 9).last, () => { const { pi, P } = chain(0.9, 0.6, 2); let s = 0; for (const i of [0, 1]) for (const j of [0, 1]) s += pi[i] * P[i][j] * log2(P[i][j] / pi[j]); return s; },
    () => { const { pi, P } = chain(0.9, 0.6, 2); const J = [0, 1].flatMap((i) => [0, 1].map((k) => pi[i] * (P[i][0] * P[0][k] + P[i][1] * P[1][k]))); return H(J) - H(pi); }, () => lz('0010001101000010011')],
  'kd-x-segitiga': [
    () => best((a) => cost(tri, [-a, a], -1, 1), 0, 1), () => cost(tri, [-1 / 3, 1 / 3], -1, 1), () => cost(tri, [-0.75, -0.25, 0.25, 0.75], -1, 1), () => (four[0] + four[1]) / 2,
    () => dB(cost(tri, [-0.75, -0.25, 0.25, 0.75], -1, 1) / cost(tri, [-four[1], -four[0], ...four], -1, 1)), () => H([[-1, -0.5], [-0.5, 0], [0, 0.5], [0.5, 1]].map(([a, b]) => area(tri, a, b)))],
  'kd-x-kotak': [
    () => rank(S.slice(0, 3)), () => 2 * deg * Math.asin(hypot(1, 0, 1) / 2 / sqrt(2)), () => 3 - miss((t, k) => S[3][k]), () => miss((t) => t),
    () => { const e = (c) => mean(S.slice(0, 3).map((v) => dot(v.map((x, i) => x - c[i]), v.map((x, i) => x - c[i])))); const c = [0, 0, 0]; for (let n = 0; n < 5; n++) for (const i of [0, 1, 2]) c[i] = best((v) => e(c.map((x, k) => (k === i ? v : x))), -3, 3); return e(c); }],
  'kd-x-satelit': [
    () => cross((R) => R / 2 + 0.2 * (R / 2) - 18, 1, 60), () => energy(grid(6).filter(([x, y]) => abs(x) + abs(y) < 10)), () => dB(energy(grid(8)) / 6 / (energy(grid(6).filter(([x, y]) => abs(x) + abs(y) < 10)) / 5)), () => pulse(0.5, 0.2), () => pulse(-0.9, 0.2)],
  'kd-x-osilator': [
    () => (atan2(sin(2 * PI * 58e3 * 4e-6), cos(2 * PI * 58e3 * 4e-6)) * deg + 360) % 360, () => survives(8), () => -20 * log10(2 * beat(cos, (t) => cos(t + PI / 6))),
    () => { const rx = (a, b) => { const s = (t) => sqrt(2) * (a * cos(t) - b * sin(t)); return [beat(s, (t) => sqrt(2) * cos(t)), beat(s, (t) => -sqrt(2) * sin(t + 5 / deg))]; }; const [p, q] = [rx(1, 0), rx(0, 1)]; const al = [(p[0] + q[1]) / 2, (p[1] - q[0]) / 2]; const be = [(p[0] - q[1]) / 2, (p[1] + q[0]) / 2]; return 20 * log10(hypot(...al) / hypot(...be)); },
    () => (0.01 / (3e8 / 5.8e9)) * 360],
  'kd-x-derau': [
    () => sqrt(1e-9 * 2 * area((u) => 1e6 / (2 * PI) / cos(u) ** 2 / (1 + Math.tan(u) ** 2), 0, PI / 2 - 1e-9)), () => above(0.05, 0, 5e-4) + (1 - above(-0.05, 0, 5e-4)), () => area((t) => exp(-t) * exp(-t - 2), 0, 40) / area((t) => exp(-2 * t), 0, 40),
    () => 1 - area((x) => gauss(x) * (1 - 2 * above(sqrt(max(0, 9 - x * x)))), -3, 3, 1200), () => { const m2 = area((x) => x * x * gauss(x), -12, 12); const m4 = area((x) => x ** 4 * gauss(x), -12, 12); return sqrt(200 * (m4 - m2 * m2)) / (200 * m2); }],
  'kd-x-penerima': [
    () => cross((x) => 0.3 * gauss(x, 2, 1.5) - 0.7 * gauss(x, -2, 1.5), -2, 2), () => area((x) => min(0.3 * gauss(x, 2, 1.5), 0.7 * gauss(x, -2, 1.5)), -14, 14, 40000), () => { const s = (t) => 2 * (1 - abs(t - 1.5) / 1.5); return dB((2 * 1e-6 * (area((t) => s(t) ** 2, 0, 1.5) + area((t) => s(t) ** 2, 1.5, 3))) / 1e-6); },
    () => best((x) => -ratioRC(x), 0.3, 4), () => -dB(ratioRC(best((x) => -ratioRC(x), 0.3, 4))), () => { const g = (w) => (1 + 0.5 * w) ** 2 / (1 + w * w + 1.2 * w); return g(best((w) => -g(w), -3, 3)); }],
  'kd-x-konstelasi': [
    () => above(1, 0, 1 / (2 * 10 ** 0.8)), () => (above(1.2, 0, 1 / (2 * 10 ** 0.8)) + above(0.8, 0, 1 / (2 * 10 ** 0.8))) / 2,
    () => { const g = 10 ** 0.8; return area((th) => area((x) => (x / PI) * exp(-((x * cos(th) - sqrt(2 * g)) ** 2 + (x * sin(th)) ** 2)) * exp(-x * x), 0, 12, 600), 0, 2 * PI, 400); },
    () => { const ring = (M) => Array.from({ length: M }, (_, k) => [cos((2 * PI * k) / M), sin((2 * PI * k) / M)]); return 20 * log10((closest(ring(4)) * sqrt(2)) / (closest(ring(8)) * sqrt(3))); }, () => qamError(4, 10 ** 1.5),
    () => { const within = (pts, n) => energy(pts.sort((p, q) => dot(p, p) - dot(q, q)).slice(0, n)); const sq = []; const hx = []; for (let i = -130; i <= 130; i++) for (let j = -130; j <= 130; j++) { sq.push([i, j]); hx.push([i + j / 2, (j * sqrt(3)) / 2]); } return dB(within(sq, 30000) / within(hx, 30000)); }],
  'kd-x-kapasitas': [
    () => { const I = (q) => H([q / 2, 1 - q / 2]) - q * H([0.5, 0.5]); return I(best((q) => -I(q), 0, 1)); }, () => { const p = words(2).filter((w) => ones(w) === 1).length * 0.1 * 0.9; return 1 - H([p, 1 - p]); }, () => { const N = 2.76e-19; return 1000 * 2 * (0.5 * log2(2 * PI * Math.E * (2e-19 + N) * 1e19) - 0.5 * log2(2 * PI * Math.E * N * 1e19)); },
    () => { const W = 1e8; return (W * Math.log1p(2e-19 / (2.76e-22 * W))) / log(2); }, () => dB(cross((e) => log2(1 + 3 * e) - 3, 0.1, 50)),
    () => { const C = (a, b) => 0.5 * (log2(1 + a) + log2(1 + b / 2) + log2(1 + (5 - a - b) / 6)); let top = 0; for (let a = 0; a <= 5; a += 0.05) for (let b = 0; a + b <= 5 + 1e-9; b += 0.05) top = max(top, C(a, b)); return top; }],
  'kd-x-golay': [
    () => repair(Array.from({ length: 15 }, (_, i) => ([2, 5, 9, 11, 14, 15].includes(i + 1) ? 1 : 0))), () => words(15).filter((w) => ones(w) > 1).reduce((s, w) => s + 0.02 ** ones(w) * 0.98 ** (15 - ones(w)), 0), () => spanC.filter((w) => ones(w) === 4).length,
    () => Number(row(23).slice(0, 4).reduce((s, v) => s + v)), () => 20 * log10(sqrt(4 * 7 * (12 / 23)) / 2), () => hamming7.filter((w) => ones(w)).reduce((s, w) => s + 0.05 ** ones(w) * 0.95 ** (7 - ones(w)), 0)],
  'kd-x-viterbi': [
    () => min(...words(8).filter((w) => ones(w)).map((w) => ones(convolve(B775, w)))), () => dB(min(...single(8).map((w) => ones(convolve(B775, w)))) / 3), () => decode([...'11001111011111'].map(Number), 5), () => single(9).filter((w) => ones(convolve(A75, w)) === 9).length,
    () => { const size = (e) => { let s = 0; for (let k = 0; k < e.length + 2; k++) s += (0.5 * (e[k] || 0) + (e[k - 1] || 0) + 0.5 * (e[k - 2] || 0)) ** 2; return s; }; let low = Infinity; for (let n = 0; n < 3 ** 8; n++) { const e = Array.from({ length: 8 }, (_, i) => 2 * ((Math.floor(n / 3 ** i) % 3) - 1)); if (e.some((v) => v)) low = min(low, size(e)); } return dB(size([2]) / low); }],
  'kd-x-arq': [
    () => register('10110101', '10011'), () => { let n = 1; while (register(`1${'0'.repeat(n - 1)}1`, '100101') !== 0) n++; return n; }, () => 100 / rounds((n) => 26 * n), () => 100 / rounds((n) => 1 + 26 * (n - 1)), () => 16 * (100 / rounds((n) => 26 * n)),
    () => best((L) => -(L / (L + 320)) * 0.9999 ** (L + 320), 10, 10000)],
  'kd-x-kereta': [
    () => { const f = 3.5e9; const v = 300 / 3.6; return f * (1 / (1 - v / 3e8)) - f; }, () => 100 * area((x) => exp(-x), 0, 10 ** -1.5), () => 100 * area((x) => exp(-x) * area((y) => exp(-y), 0, 10 ** -1.5 - x, 100), 0, 10 ** -1.5, 100),
    () => { const g = 10 ** 1.5; return area((h) => 2 * h * exp(-h * h) * above(h * sqrt(2 * g)), 0, 6, 1200); }, () => -dB(cross((x) => area((u) => exp(-u), 0, x) - 0.01, 0, 1)), () => { let d = [1]; for (let i = 0; i < 512; i++) d = Array.from({ length: d.length + 1 }, (_, k) => ((d[k] || 0) + (d[k - 1] || 0)) / 2); return dB((64 * 64) / d.reduce((s, q, k) => s + q * (2 * k - 512) ** 2, 0)); }],
  'kd-x-pesan': [() => { let n = 0; for (let left = 1024; left > 0; n++) left -= 16 > 15 ? 1 : 0; return n; }, () => { let [sent, n] = [0, 31]; while (sent < 1024) { sent += 16; n++; } return n; }, () => hijack.pointer, () => 31 - 16, () => (hijack.ok ? hijack.rows : 0), () => (100 * 1024) / (hijack.rows * 16)],
};

export const COMM_AGAIN = {
  'kd-estafet': ({ k, p }) => { let q = 0; for (let i = 0; i < k; i++) q = q * (1 - p) + (1 - q) * p; return 100 * q; },
  'kd-huffman': ({ w }) => shortest(w.map((v) => v / 20), 2, 4),
  'kd-indeks': ({ n, k }) => bitsFor(row(n)[k]),
  'kd-laju': ({ a, b }) => chain(a, b, 9).last,
  'kd-pusat': ({ a, b }) => best((v) => area((x) => (x - v) ** 2 * 2 * x, a, b, 200), 0, 1),
  'kd-sudut': ({ u, v }) => { const [a, b] = [u, v].map((x) => x.map((y) => y / hypot(...x))); return 2 * deg * Math.asin(hypot(...a.map((x, i) => x - b[i])) / 2); },
  'kd-laju-qam': ({ W, al, m }) => { const R = cross((r) => (r / 2) * (1 + al) - W / 2, 0, 200); return R * log2(grid(2 ** (m / 2)).length); },
  'kd-fase': ({ L }) => survives(2 * L),
  'kd-lantai': ({ B, nf, Tk }) => 10 * log10(1.380649e-23 * Tk * B * 1e6 * 10 ** (nf / 10)) + 30,
  'kd-ambang': ({ A, v, p }) => cross((x) => log(1 - p) - (x - A) ** 2 / (2 * v) - log(p) + (x + A) ** 2 / (2 * v), -50, 50),
  'kd-mahal': ({ kind, m }) => { const M = 2 ** m; const pts = { PSK: () => Array.from({ length: M }, (_, k) => [cos((2 * PI * k) / M), sin((2 * PI * k) / M)]), QAM: () => grid(2 ** (m / 2)), PAM: () => Array.from({ length: M }, (_, k) => [2 * k, 0]).map(([x]) => [x - M + 1, 0]) }[kind](); return dB(4 / (closest(pts) ** 2 / (energy(pts) / m))); },
  'kd-kapasitas-hitung': ({ W, snr }) => cross((C) => 2 ** (C / W) - 1 - 10 ** (snr / 10), 0, 20 * W),
  'kd-sindrom': ({ word }) => repair(word),
  'kd-trellis': ({ got, n }) => decode(got, n),
  'kd-sisa': ({ data, g }) => register(data, g),
  'kd-putus': ({ m, L }) => 100 * area((x) => exp(-x), 0, 10 ** (-m / 10)) ** L,
};
