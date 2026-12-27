// Second calculations for the quantum computing exams and practice problems: circuits run on state vectors,
// gates and errors counted one by one, matrices multiplied out, random processes followed step by step.
const { PI, abs, atan2, cos, exp, floor, hypot, log, max, min, round, sin, sqrt } = Math;
const deg = PI / 180;

/* Complex numbers are [re, im]; matrices are rows of them. */
const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const add = ([a, b], [c, d]) => [a + c, b + d];
const size = ([a, b]) => a * a + b * b;
const times = (A, B) => A.map((row) => B[0].map((_, j) => row.reduce((s, x, k) => add(s, mul(x, B[k][j])), [0, 0])));
const c = (x) => [x, 0];
const power = (A, n) => (n === 1 ? A : n % 2 ? times(A, power(A, n - 1)) : power(times(A, A), n / 2));
/** e^{-iHt} for a small matrix, by a Taylor series of a small piece, squared 10 times. */
const evolve = (Hm, t) => { let S = Hm.map((_, i) => Hm.map((__, j) => c(i === j ? 1 : 0))); let term = S; const G = Hm.map((r) => r.map((z) => mul(z, [0, -t / 1024]))); for (let k = 1; k < 9; k++) { term = times(term, G).map((r) => r.map(([a, b]) => [a / k, b / k])); S = S.map((r, i) => r.map((z, j) => add(z, term[i][j]))); } return power(S, 1024); };
/** Largest |(U-V)ψ| over qubit states, by trying a fine grid of them. */
const apart = (U, V) => { let top = 0; for (let a = 0; a <= 90; a++) for (let b = 0; b < 360; b += 2) { const psi = [c(cos(a * deg)), [sin(a * deg) * cos(b * deg), sin(a * deg) * sin(b * deg)]]; const d = [0, 1].map((i) => [0, 1].reduce((s, j) => add(s, mul(add(U[i][j], mul([-1, 0], V[i][j])), psi[j])), [0, 0])); top = max(top, sqrt(size(d[0]) + size(d[1]))); } return top; };
const Xm = [[c(0), c(1)], [c(1), c(0)]]; const Zm = [[c(1), c(0)], [c(0), c(-1)]]; const Hd = [[c(sqrt(0.5)), c(sqrt(0.5))], [c(sqrt(0.5)), c(-sqrt(0.5))]]; const Tg = [[c(1), c(0)], [c(0), [sqrt(0.5), sqrt(0.5)]]];
const ones = (x) => { let n = 0; for (let y = x; y; y >>= 1) n += y & 1; return n; };
const entropy = (ps) => ps.reduce((s, p) => (p > 0 ? s - (p * log(p)) / log(2) : s), 0);
/** Eigenvalues of a real symmetric matrix (Jacobi rotations). */
const eigen = (M) => { const A = M.map((r) => [...r]); const n = A.length; for (let sweep = 0; sweep < 60; sweep++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (abs(A[p][q]) < 1e-14) continue; const th = 0.5 * atan2(2 * A[p][q], A[q][q] - A[p][p]); const [C, S] = [cos(th), sin(th)]; for (let k = 0; k < n; k++) { const [x, y] = [A[k][p], A[k][q]]; A[k][p] = C * x - S * y; A[k][q] = S * x + C * y; } for (let k = 0; k < n; k++) { const [x, y] = [A[p][k], A[q][k]]; A[p][k] = C * x - S * y; A[q][k] = S * x + C * y; } } return A.map((r, i) => r[i]).sort((a, b) => a - b); };

/** Probabilities after a Fourier transform of the amplitudes, summed term by term; sign -1 is the inverse. */
const fourier = (amps, sign = 1) => { const N = amps.length; return amps.map((_, k) => amps.reduce((s, a, x) => (a[0] || a[1] ? add(s, mul(a, [cos((2 * PI * x * k) / N), sign * sin((2 * PI * x * k) / N)])) : s), [0, 0]).map((v) => v / sqrt(N))); };
/** Reading k in phase estimation, for one k: the register Σ e^{2πiφx}|x⟩/√N against ⟨k|F⁻¹. */
const phase = (phi, N, k) => { let s = [0, 0]; for (let x = 0; x < N; x++) s = add(s, [cos(2 * PI * x * (phi - k / N)), sin(2 * PI * x * (phi - k / N))]); return size(s) / N ** 2; };

/* Reversible gates on 3 bits as permutations of 0…7, bit 0 on the right. */
const nots = [0, 1, 2].map((t) => [...Array(8).keys()].map((x) => x ^ (1 << t)));
const cnots = [0, 1, 2].flatMap((a) => [0, 1, 2].filter((t) => t !== a).map((t) => [...Array(8).keys()].map((x) => x ^ (((x >> a) & 1) << t))));
const toffolis = [0, 1, 2].map((t) => { const [a, b] = [0, 1, 2].filter((i) => i !== t); return [...Array(8).keys()].map((x) => x ^ ((((x >> a) & (x >> b)) & 1) << t)); });
/** Every permutation reachable with these gates → the least number of gates. */
const reach = (gates) => { const start = '01234567'; const far = new Map([[start, 0]]); let layer = [start]; while (layer.length) { const next = []; for (const s of layer) for (const g of gates) { const u = [...s].map((v) => g[v]).join(''); if (!far.has(u)) { far.set(u, far.get(s) + 1); next.push(u); } } layer = next; } return far; };
let all; const every = () => (all ??= reach([...nots, ...cnots, ...toffolis]));

/** One-qubit operations up to a phase, by the number of T gates they need: breadth first over H, S and T. */
const name = (U) => { const z = U.flat().find((v) => size(v) > 1e-6); const n = sqrt(size(z)); const u = [z[0] / n, -z[1] / n]; return U.flat().map((v) => mul(v, u).map((x) => (round(x * 1e4) + 0) || 0).join()).join('|'); };
let tCount; const byT = () => {
  if (tCount) return tCount; const S = times(Tg, Tg); const seen = new Set(); tCount = [];
  let layer = [[[c(1), c(0)], [c(0), c(1)]]];
  for (let t = 0; t < 4; t++) { const found = []; const stack = [...layer]; while (stack.length) { const U = stack.pop(); const k = name(U); if (seen.has(k)) continue; seen.add(k); found.push(U); stack.push(times(Hd, U), times(S, U)); } tCount.push(found.length); layer = found.map((U) => times(Tg, U)); }
  return tCount;
};
const HTHT = times(times(Hd, Tg), times(Hd, Tg)); const angle = (U) => { const tr = [U[0][0][0] + U[1][1][0], U[0][0][1] + U[1][1][1]]; return 2 * Math.acos(min(1, sqrt(size(tr)) / 2)) / deg; }; // distance from the identity, phase ignored

/** Output probabilities of Hadamards, a phase oracle, Hadamards. */
const spectrum = (n, g) => { const N = 2 ** n; const v = Array.from({ length: N }, (_, x) => (g(x) ? -1 : 1) / sqrt(N)); for (let b = 1; b < N; b *= 2) for (let x = 0; x < N; x++) if (!(x & b)) { const [p, q] = [v[x], v[x | b]]; v[x] = (p + q) * sqrt(0.5); v[x | b] = (p - q) * sqrt(0.5); } return v.map((a) => a * a); };
const major = spectrum(5, (x) => ones(x) > 2); const mixed = (w) => major.reduce((s, p, z) => (ones(z) === w ? s + p : s), 0);

/** Chance after m random vectors in d dimensions (mod 2) of each rank, and the mean wait for full rank. */
const ranks = (d, m) => { let p = [1, ...Array(d).fill(0)]; for (let i = 0; i < m; i++) p = p.map((x, r) => x * 2 ** (r - d) + (r ? p[r - 1] * (1 - 2 ** (r - 1 - d)) : 0)); return p; };
const wait = (d) => { let [p, s] = [[1, ...Array(d).fill(0)], 0]; for (let i = 0; i < d + 80; i++) { s += 1 - p[d]; p = p.map((x, r) => x * 2 ** (r - d) + (r ? p[r - 1] * (1 - 2 ** (r - 1 - d)) : 0)); } return s; };
const secret = (n, ys) => { for (let s = 1; s < 2 ** n; s++) if (ys.every((y) => ones(y & s) % 2 === 0)) return s; return 0; };
const comb = (N, r, x0) => { const at = Array.from({ length: N }, (_, x) => x).filter((x) => x % r === x0); return Array.from({ length: N }, (_, x) => c(x % r === x0 ? 1 / sqrt(at.length) : 0)); };

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const powMod = (a, e, N) => { let x = 1; for (let i = 0; i < e; i++) x = (x * a) % N; return x; };
const order = (a, N) => { for (let r = 1; ; r++) if (powMod(a, r, N) === 1) return r; };
/** The only denominator below N whose fraction comes within 1/2N² of x. */
const nearby = (x, N) => { for (let r = 1; r < N; r++) if (abs(x - round(x * r) / r) < 1 / (2 * N * N)) return r; return 0; };

/** Grover on the real plane of (rest, answers), one reflection at a time. */
const search = (p, k) => { const v = [sqrt(1 - p), sqrt(p)]; let x = [...v]; for (let i = 0; i < k; i++) { x = [x[0], -x[1]]; const d = x[0] * v[0] + x[1] * v[1]; x = [2 * d * v[0] - x[0], 2 * d * v[1] - x[1]]; } return x[1] ** 2; };
const best = (g, a, b) => { let k = a; for (let i = a; i <= b; i++) if (g(i) > g(k)) k = i; return k; };
/** Chance per reading when counting: the Grover rotation controlled on x, then an inverse Fourier transform. */
const count = (p, P) => { const parts = [0, 1].map((side) => Array.from({ length: P }, (_, x) => { const t = (2 * x + 1) * Math.asin(sqrt(p)); return c((side ? sin(t) : cos(t)) / sqrt(P)); })); const [a, b] = parts.map((v) => fourier(v, -1)); return a.map((z, k) => size(z) + size(b[k])); };
const errorAt = (p, P) => (2 * PI * sqrt(p * (1 - p))) / P + (PI / P) ** 2;

/** Bell pairs as chances of the four Bell states: index bit 0 = X error, bit 1 = Z error. Joining adds errors mod 2. */
const join = (a, b) => [0, 1, 2, 3].map((k) => [0, 1, 2, 3].reduce((s, i) => s + a[i] * b[i ^ k], 0));
const pair = (F) => [F, (1 - F) / 3, (1 - F) / 3, (1 - F) / 3]; const chain = (F, n) => { let p = pair(F); for (let i = 1; i < n; i++) p = join(p, pair(F)); return p; };
/** Two pairs, CNOTs from the first to the second, keep if the second shows no X error. */
const purify = (F) => { const p = pair(F); let [ok, good] = [0, 0]; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const x2 = (a ^ b) & 1; const z1 = ((a ^ b) >> 1) & 1; if (x2) continue; ok += p[a] * p[b]; if (!(a & 1) && !z1) good += p[a] * p[b]; } return [good / ok, ok]; };
/** Mean teleportation fidelity: the six axis states, with the Pauli error applied to each. */
const carry = (p) => { let s = 0; for (const flips of [[0, 1, 0, 1], [0, 0, 1, 1], [0, 1, 1, 0]]) s += (2 * p.reduce((t, q, k) => t + (flips[k] ? 0 : q), 0)) / 6; return s; };

/** The two lowest energies of adiabatic search, from the whole N×N matrix. */
const gapAt = (N, s) => { const e = eigen(Array.from({ length: N }, (_, i) => Array.from({ length: N }, (__, j) => (i === j ? 1 : 0) - (1 - s) / N - (i === j && i === 0 ? s : 0)))); return e[1] - e[0]; };
/** The same for large N, in the plane of the answer and the rest. */
const gapFlat = (N, s) => { const [a, b] = [sqrt(1 / N), sqrt(1 - 1 / N)]; const e = eigen([[1 - (1 - s) * a * a - s, -(1 - s) * a * b], [-(1 - s) * a * b, 1 - (1 - s) * b * b]]); return e[1] - e[0]; };
const clock = (T) => eigen(Array.from({ length: T + 1 }, (_, i) => Array.from({ length: T + 1 }, (__, j) => (i === j ? (i === 0 || i === T ? 0.5 : 1) : abs(i - j) === 1 ? -0.5 : 0))));
const ringStates = (n) => { const cost = (x) => { let e = 0; for (let i = 0; i < n; i++) e += ((x >> i) & 1) === ((x >> ((i + 1) % n)) & 1) ? 1 : 0; return e; }; const es = Array.from({ length: 2 ** n }, (_, x) => cost(x)); return es.filter((e) => e === min(...es)).length; };

/** ρ_A from the amplitudes of |00⟩, |01⟩, |10⟩, |11⟩, as eigenvalues. */
const reduced = (v) => eigen([[v[0] ** 2 + v[1] ** 2, v[0] * v[2] + v[1] * v[3]], [v[0] * v[2] + v[1] * v[3], v[2] ** 2 + v[3] ** 2]]);
const halfPair = [sqrt(0.8), 0, sqrt(0.1), sqrt(0.1)];
/** Pauli chances [1, X, Y, Z] after n uses of a depolarising channel. */
const noisy = (p, n) => { let v = [1, 0, 0, 0]; const k = [1 - 0.75 * p, p / 4, p / 4, p / 4]; for (let i = 0; i < n; i++) v = [0, 1, 2, 3].map((a) => [0, 1, 2, 3].reduce((s, b) => s + v[b] * k[a ^ b], 0)); return v; };
const wernerT = (F) => { const e = (1 - F) / 3; const B = [[1, 0, 0, 1], [1, 0, 0, -1], [0, 1, 1, 0], [0, 1, -1, 0]].map((b) => b.map((x) => x * sqrt(0.5))); const R = [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => [F, e, e, e].reduce((s, q, k) => s + q * B[k][i] * B[k][j], 0))); return eigen(R.map((r, i) => r.map((_, j) => R[(i & 2) | (j & 1)][(j & 2) | (i & 1)])))[0]; };

/** Sum over all patterns of n places of the chance that `test` holds, each place failing with probability p. */
const patterns = (n, p, test) => { let s = 0; for (let x = 0; x < 2 ** n; x++) if (test(ones(x))) s += p ** ones(x) * (1 - p) ** (n - ones(x)); return s; };

/* Paulis on n qubits as [x mask, z mask], qubit 0 on the left. */
const paulis = (n) => { const out = []; for (let x = 0; x < 2 ** n; x++) for (let z = 0; z < 2 ** n; z++) out.push([x, z, ones(x | z)]); return out; };
const commute = (a, b) => ones((a[0] & b[1]) ^ (a[1] & b[0])) % 2 === 0;
const read = (s) => [...s].reduce(([x, z], l) => [2 * x + (l === 'X' || l === 'Y' ? 1 : 0), 2 * z + (l === 'Z' || l === 'Y' ? 1 : 0)], [0, 0]);
const FOUR = [[15, 0], [0, 15]]; const passing = paulis(4).filter((e) => FOUR.every((s) => commute(e, s))); const chance = (e, p, n) => (p / 3) ** e[2] * (1 - p) ** (n - e[2]);
const isCheck = ([x, z]) => (x === 0 || x === 15) && (z === 0 || z === 15);
const passes = passing.reduce((s, e) => s + chance(e, 0.02, 4), 0); const harmful = passing.filter((e) => !isCheck(e)).reduce((s, e) => s + chance(e, 0.02, 4), 0);
const FIVE = ['XZZX1', '1XZZX', 'X1XZZ', 'ZX1XZ'].map(read); const syndrome = (e) => FIVE.reduce((s, g) => 2 * s + (commute(e, g) ? 0 : 1), 0);
/** Failure of the five-qubit code: undo the lightest error with the same syndrome, see whether a check remains. */
const fiveFails = (p) => { const every5 = paulis(5); const fix = {}; for (const e of every5) if (e[2] < 2) fix[syndrome(e)] = e; const group = new Set(); for (let m = 0; m < 16; m++) { let [x, z] = [0, 0]; FIVE.forEach((g, i) => { if ((m >> i) & 1) { x ^= g[0]; z ^= g[1]; } }); group.add(x * 32 + z); } let s = 0; for (const e of every5) { const u = fix[syndrome(e)]; if (!group.has((e[0] ^ u[0]) * 32 + (e[1] ^ u[1]))) s += chance(e, p, 5); } return s; };
/** Rank mod 2 of the toric code's vertex and face checks. */
const toric = (L) => { const h = (r, k) => ((r + L) % L) * L + ((k + L) % L); const v = (r, k) => L * L + h(r, k); let n = 0; for (const kind of [0, 1]) { const rows = []; for (let r = 0; r < L; r++) for (let k = 0; k < L; k++) rows.push((kind ? [h(r, k), h(r + 1, k), v(r, k), v(r, k + 1)] : [h(r, k), h(r, k - 1), v(r, k), v(r - 1, k)]).reduce((s, b) => s ^ (1n << BigInt(b)), 0n)); while (rows.length) { const p = rows.pop(); if (!p) continue; n += 1; const low = p & -p; rows.forEach((q, i) => { if (q & low) rows[i] = q ^ p; }); } } return n; };
const until = (test, a = 1, step = 1) => { let k = a; while (!test(k)) k += step; return k; };
/** Key rate from the joint bit and phase errors: 1 less what correction and compression cost. */
const secretRate = (q, waste = 1) => 1 - waste * entropy([q, 1 - q]) - entropy([q, 1 - q]);
const decays = (g, test) => { let s = 0; for (const [x, p] of [[0, 0.5], [15, 0.5]]) for (let y = 0; y < 16; y++) if ((y & x) === y && test(ones(y))) s += p * g ** ones(y) * (1 - g) ** ones(x ^ y); return s; };

export const exams = {
  'qc-x-klasik': [() => { let e = 0; for (let g = 0; g < 6000; g++) e += 1.380649e-23 * 300 * log(2); return e / 1e-9 * 1e9; }, () => 6000 + 64 + 6000, () => every().size, () => reach([...nots, ...cnots]).size, () => every().get('01234657'), () => { const W = (T) => (T === 1 ? 1 : 3 * W(T / 2)); return W(1024); }],
  'qc-x-daftar': [() => 2 ** 37 / 1e9, () => swap(35)[0], () => swap(35)[1], () => until((k) => swap(35)[0] ** k <= 0.01), () => apart(evolve(Xm, 500 * 0.1 * deg), [[c(1), c(0)], [c(0), c(1)]]),
    () => { let p = new Map([[0, 1]]); for (let i = 0; i < 500; i++) { const q = new Map(); p.forEach((w, k) => { q.set(k + 1, (q.get(k + 1) ?? 0) + w / 2); q.set(k - 1, (q.get(k - 1) ?? 0) + w / 2); }); p = q; } let s = 0; p.forEach((w, k) => { s += w * sin(k * 0.1 * deg) ** 2; }); return 100 * s; }],
  'qc-x-universal': [() => { let n = 0; for (let i = 0; i < 8; i++) for (let j = 0; j < i; j++) n += 1; return n; }, () => until((m) => 4 * m + 3 * 4 + 1 >= 4 ** 4, 0), () => byT()[1], () => byT().reduce((s, x) => s + x), () => angle(HTHT), () => { let U = HTHT; let k = 1; while (angle(U) > 1) { U = times(U, HTHT); k += 1; } return k; }],
  'qc-x-orakel': [() => (major[0] < 1e-20 ? 0 : 1), () => major[16], () => mixed(3), () => major[31], () => spectrum(14, (x) => (ones(x & 0b1011010011) + ((x * 77) % 16384 < 1638 ? 1 : 0)) % 2)[0b1011010011], () => until((t) => 2 * t >= 64)],
  'qc-x-simon': [() => secret(5, [0b11101, 0b00110, 0b01001, 0b01110]), () => ranks(4, 4)[4], () => wait(4), () => { let l = 0; for (let i = 0; i < 1e6; i++) l += Math.log1p(-i / 2 ** 40); return 1 - exp(l); }, () => wait(3), () => wait(127)],
  'qc-x-fourier': [() => { let g = 0; for (let i = 0; i < 32; i++) { g += 1; for (let j = i + 1; j < 32; j++) g += 1; } return g; }, () => { let g = 0; for (let i = 0; i < 32; i++) { g += 1; for (let j = i + 1; j < 32; j++) if (j - i + 1 <= 8) g += 1; } return g; },
    () => { const v = Array.from({ length: 8 }, (_, x) => c(x === 5 ? 1 : 0)); const z = fourier(v)[3]; return (atan2(z[1], z[0]) / deg + 360) % 360; }, () => size(fourier(comb(64, 3, 0))[21]), () => { const p = fourier(comb(64, 3, 0)).map(size); return p[0] + p[21] + p[43]; }, () => { const v = Array.from({ length: 64 }, (_, x) => c(x === 20 ? 1 : 0)); const p = fourier(fourier(v)).map(size); return p.indexOf(max(...p)); }],
  'qc-x-fase': [() => phase(1 / 3, 16, 5), () => phase(1 / 3, 16, 5) + phase(1 / 3, 16, 6), () => until((t) => 1 / (2 * (2 ** (t - 8) - 2)) <= 0.02, 10), () => { let n = 0; for (let j = 0; j < 13; j++) n += 2 ** j; return n; }, () => ((0b1011 / 16) * 360) % 180, () => patterns(5, 0.19, (w) => w < 3)],
  'qc-x-shor': [() => order(3, 55), () => powMod(3, 10, 55), () => { let n = 0; for (let a = 1; a < 55; a++) if (gcd(a, 55) === 1) { const r = order(a, 55); if (r % 2 === 0 && powMod(a, r / 2, 55) !== 54) n += 1; } return n; }, () => until((t) => 2 ** t >= 55 * 55), () => nearby(1434 / 4096, 55),
    () => { let p = 0; for (let x0 = 0; x0 < 20; x0++) { let s = [0, 0]; for (let x = x0; x < 4096; x += 20) s = add(s, [cos((2 * PI * x * 1434) / 4096), sin((2 * PI * x * 1434) / 4096)]); p += size(s) / 4096 ** 2; } return p; }, () => { let n = 0; for (let s = 0; s < 20; s++) if (nearby(s / 20, 55) === 20) n += 1; return n / 20; }],
  'qc-x-grover': [() => best((k) => search(1 / 1024, k), 1, 45), () => 100 * search(16 / 4096, 25), () => { let m = Infinity; for (let k = 1; k < 60; k++) { let [s, left] = [0, 1]; for (let i = 0; i < 4000; i++) { s += left * k; left *= 1 - search(1 / 1024, k); } m = min(m, s); } return m; }, () => { let [e, n] = [0.3, 1]; while (e >= 1e-12) { e = e ** 3; n *= 3; } return n; }, () => (PI / 4) * sqrt(2 ** 128 / 1e6) * 1e-6 / (365.25 * 86400)],
  'qc-x-hitung': [() => best((k) => count(1 / 64, 128)[k], 0, 63), () => 2048 * (1 - cos((2 * PI * 5) / 128)), () => { const p = count(1 / 64, 128); return p[5] + p[123]; }, () => 4096 * errorAt(1 / 64, 128), () => { let [a, b] = [1, 1e6]; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (4096 * errorAt(1 / 64, m) > 1) a = m; else b = m; } return a; }, () => 1000 + (PI / 4) * 2 ** 20 / sqrt(1000)],
  'qc-x-teleport': [() => carry(pair(0.92)), () => chain(0.92, 5)[0], () => until((n) => chain(0.92, n + 1)[0] <= 0.5), () => purify(0.92)[0], () => 2 / purify(0.92)[1], () => 2 - entropy(pair(0.92))],
  'qc-x-model': [() => ringStates(5), () => gapFlat(4096, 0.5), () => { let n = 0; for (let i = 0; i < 40000; i++) if (gapFlat(4096, 0.4 + (0.2 * (i + 0.5)) / 40000) < 2 * gapFlat(4096, 0.5)) n += 1; return (0.2 * n) / 40000; }, () => { let s = 0; const n = 200000; for (let i = 0; i < n; i++) s += 1 / gapSquared(1e6, (i + 0.5) / n) / n; return (1e6 / s) * (64 / 1000); },
    () => apart(evolve([[c(1), c(1)], [c(1), c(-1)]], 1), power(times(evolve(Xm, 0.1), evolve(Zm, 0.1)), 10)), () => clock(20)[1] - clock(20)[0]],
  'qc-x-kanal': [() => reduced(halfPair)[1], () => entropy(reduced(halfPair)), () => { const v = noisy(0.05, 20); return v[0] + v[3] - v[1] - v[2]; }, () => noisy(0.05, 20)[1], () => { const [a, b] = [0.5 + 0.3 * 0.5, sqrt(0.7) * 0.5]; return a * a + (1 - a) ** 2 + 2 * b * b; }, () => wernerT(0.7)],
  'qc-x-syarat': [() => patterns(4, 0.1, (w) => w < 2), () => patterns(5, 0.1, (w) => w > 2), () => until((n) => 2 * 2 < n / 2), () => until((n) => 4 * paulis(n).filter((e) => e[2] < 2).length <= 2 ** n), () => decays(0.05, (w) => w > 1), () => decays(0.05, (w) => w === 0) - 0.95 * 0.95],
  'qc-x-stabil': [() => passing.length, () => passing.filter((e) => e[2] === 2).length, () => 100 * (1 - passes), () => (100 * harmful) / passes, () => 100 * fiveFails(0.02), () => toric(4)],
  'qc-x-toleran': [() => { let n = 0; for (let i = 0; i < 60; i++) for (let j = 0; j < i; j++) n += 1; return 100 / n; }, () => { let [p, k] = [1e-4, 0]; while (p >= 1e-12) { p = 1770 * p * p; k += 1; } return k; }, () => until((d) => 0.1 * 0.05 ** ((d + 1) / 2) <= 1e-10, 3, 2), () => (1e8 * 13e-6) / 60, () => { let [p, n] = [0.005, 1]; while (p >= 1e-15) { p = 35 * p ** 3; n *= 15; } return n; }, () => patterns(5, 0.02, (w) => w > 2)],
  'qc-x-kunci': [() => secretRate(0.03), () => 4.5 * secretRate(0.03, 1.15), () => { let f = 0; for (let x = 0; x < 100; x += 0.01) { const wrong = (x / 100) * 0.5 * 0.5; if (wrong <= 0.03 + 1e-12) f = x; } return f; }, () => 1 - entropy([1 - 0.045, 0.015, 0.015, 0.015]), () => until((n) => sqrt((0.03 * 0.97) / n) <= 0.001 + 1e-12), () => until((k) => { let e = 1; for (let i = 0; i < k; i++) e = e * 0.6 - e * 0.4; return e < 1e-9; })],
};
/** A swap test on |0⟩ and a tilted state, run on three qubits: the chance of 0, then of reading 00. */
function swap(a) { const b = [cos(a * deg), sin(a * deg)]; const v = [b[0], b[1], 0, 0]; const s = [v[0], v[2], v[1], v[3]]; const plus = v.map((x, i) => (x + s[i]) / 2); const p = plus.reduce((t, x) => t + x * x, 0); return [p, plus[0] ** 2 / p]; }
/** Square of the gap, for the time ∫ds/g² of a schedule that follows it. */
function gapSquared(N, s) { return 1 - 4 * (1 - 1 / N) * s * (1 - s); }

export const practice = {
  'qc-l-bennett': ({ G, r, K }) => (8.31446262 / 6.02214076e23) * K * 0.69314718 * G * r * 1e18,
  'qc-l-tukar': ({ a, K }) => { let [left, s] = [1, 0]; for (let i = 0; i < K; i++) { s += left * (1 - swap(a)[0]); left *= swap(a)[0]; } return s; },
  'qc-l-gerbangt': ({ m, e, E }) => { let n = 0; for (let x = 1; x < (m * 10 ** e * 100) / E; x *= 1.0001) n += 1; return (3 * n * log(1.0001)) / log(2) * m * 10 ** (e - 6); },
  'qc-l-spektrum': ({ table, z }) => { const p = spectrum(3, (x) => table[x] === '1')[z]; return p < 1e-12 ? 0 : p; },
  'qc-l-geser': ({ ys }) => secret(5, ys),
  'qc-l-sisir': ({ N, r, x0, k }) => size(fourier(comb(N, r, x0))[k]),
  'qc-l-fase': ({ phi, t, k }) => phase(phi, 2 ** t, k),
  'qc-l-orde': ({ N, a, t, k }) => { const r = nearby(k / 2 ** t, N); return powMod(a, r, N) === 1 ? r : 0; },
  'qc-l-perkuat': ({ pc, k }) => search(pc / 100, k),
  'qc-l-cacah': ({ N, P, k }) => (N / 2) * (1 - cos((2 * PI * k) / P)),
  'qc-l-ruas': ({ Fp, n }) => carry(chain(Fp / 100, n)),
  'qc-l-celah': ({ N, s }) => (N <= 16 ? gapAt(N, s) : gapFlat(N, s)),
  'qc-l-campur': ({ p, a }) => entropy(reduced([sqrt(1 - p), 0, sqrt(p) * cos(a * deg), sqrt(p) * sin(a * deg)])),
  'qc-l-hilang': ({ n, d, p }) => patterns(n, p, (w) => w < d),
  'qc-l-sindrom': ({ error }) => syndrome(read(error)),
  'qc-l-permukaan': ({ p, g, m }) => { let [e, d] = [0.1 * (p / 10) ** 2, 3]; while (e > 10 ** -g * (1 + 1e-9)) { e *= p / 10; d += 2; } return (m * (d * d + (d * d - 1))) / 1e6; },
  'qc-l-kunci': ({ n, q, w }) => n * secretRate(q / 100, 1 + w / 100),
};
