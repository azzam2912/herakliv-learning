// Plots and circuit pictures of the quantum engineering lessons; format in ../signals/graphs.js and ../chips/diagrams.js.
const { PI, abs, acos, asin, cos, exp, hypot, log2, log10, min, max, sin, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const clip = (y, lo, hi) => (y >= lo && y <= hi ? y : null);

/** Standard normal tail Q(x), by Simpson's rule. */
const tail = (x) => { const n = 60; const d = 8 / n; let s = 0; for (let i = 0; i <= n; i++) s += (i % n ? (i % 2 ? 4 : 2) : 1) * exp(-((x + i * d) ** 2) / 2); return (s * d) / 3 / sqrt(2 * PI); };
export const h2 = (q) => (q <= 0 || q >= 1 ? 0 : -q * log2(q) - (1 - q) * log2(1 - q));

/** Lowest three levels of a transmon, in units of E_C: 4(n − n_g)² on the diagonal, −E_J/2 beside it. */
export const transmon = (ratio, ng) => {
  const diag = Array.from({ length: 23 }, (_, i) => 4 * (i - 11 - ng) ** 2);
  const below = (E) => { let count = 0; let d = 1; diag.forEach((v, i) => { d = v - E - (i ? (ratio * ratio) / 4 / d : 0); if (abs(d) < 1e-12) d = -1e-12; if (d < 0) count++; }); return count; };
  return [0, 1, 2].map((k) => { let [a, b] = [-ratio, 60 + ratio]; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (below(m) > k) b = m; else a = m; } return (a + b) / 2; });
};

/** Arrow (x, y, z) turned by angle a about a unit axis. */
export const turn = ([x, y, z], [u, v, w], a) => {
  const [c, s, d] = [cos(a), sin(a), (u * x + v * y + w * z) * (1 - cos(a))];
  return [x * c + (v * z - w * y) * s + u * d, y * c + (w * x - u * z) * s + v * d, z * c + (u * y - v * x) * s + w * d];
};

/** Key per pulse of BB84 with single photons: detector 20%, optical error 1%, 0.2 dB/km. */
export const keyRate = (km, dark) => { const eta = 0.2 * 10 ** (-0.02 * km); const seen = dark + eta; const q = (0.5 * dark + 0.01 * eta) / seen; return (seen / 2) * (1 - 2 * h2(q)); };

/** Chance that more than half of n bits are wrong. */
export const majority = (n, p) => { let [s, c] = [0, 1]; for (let j = 0; j <= n; j++) { if (j > n / 2) s += c * p ** j * (1 - p) ** (n - j); c = (c * (n - j)) / (j + 1); } return s; };

export const QS_GRAPHS = {
  'qs-suhu': {
    param: { label: T('Frekuensi qubit (GHz)', 'Qubit frequency (GHz)'), min: 1, max: 12, step: 0.5, value: 5 },
    make: (f) => { const x = span(1, 200, 400); const p = (mk) => 100 / (1 + exp((47.99243 * f) / mk));
      return [{ title: T('Peluang mulai di 1 (%)', 'Chance of starting in 1 (%)'), x, xName: 'mK', range: [0, 50], series: [{ name: `${f} GHz`, y: x.map(p) }, { name: '0.1%', y: x.map(() => 0.1) }] }]; },
  },
  'qs-bola': {
    param: { label: T('Sudut keadaan θ (°)', 'Angle of the state θ (°)'), min: 0, max: 180, step: 5, value: 60 },
    make: (deg) => { const x = span(0, 360, 180); const a = (deg * PI) / 180;
      return [{ title: T('Peluang hasil +1', 'Chance of outcome +1'), x, xName: '°', range: [0, 1.1], series: [
        { name: T('rumus bola', 'sphere formula'), y: x.map((d) => (1 + cos((d * PI) / 180 - a)) / 2) },
        { name: T('amplitudo dikuadratkan', 'amplitude squared'), y: x.map((d) => { const m = (d * PI) / 360; return (cos(m) * cos(a / 2) + sin(m) * sin(a / 2)) ** 2; }) }] }]; },
  },
  'qs-rapat': {
    param: { label: T('Sudut sasaran (°)', 'Target angle (°)'), min: 5, max: 355, step: 10, value: 45 },
    make: (goal) => { const step = (2 * acos(cos(PI / 8) ** 2) * 180) / PI; const x = span(1, 1000, 999); let best = 180;
      return [{ title: T('Jarak terkecil sejauh ini (°)', 'Smallest distance so far (°)'), x, xName: 'k', logX: true, range: [0, 180], series: [{ name: T('jarak', 'distance'), y: x.map((k) => { const d = abs((((k * step - goal) % 360) + 540) % 360 - 180); best = min(best, d); return best; }) }] }]; },
  },
  'qs-transmon': {
    param: { label: T('E_J / E_C', 'E_J / E_C'), min: 2, max: 60, step: 2, value: 6 },
    make: (r) => { const x = span(0, 1, 60); const e = x.map((g) => transmon(r, g)); const s = sqrt(8 * r);
      return [{ title: T('Jarak tingkat dibagi √(8E_J E_C)', 'Level spacing over √(8E_J E_C)'), x, xName: 'n_g', range: [0, 2], series: [{ name: 'f₀₁', y: e.map((v) => clip((v[1] - v[0]) / s, 0, 2)) }, { name: 'f₁₂', y: e.map((v) => clip((v[2] - v[1]) / s, 0, 2)) }] }]; },
  },
  'qs-baca': {
    param: { label: T('T₁ (µs)', 'T₁ (µs)'), min: 10, max: 200, step: 10, value: 60 },
    make: (T1) => { const x = span(50, 1500, 290); const noise = (t) => 100 * tail(sqrt(t / 50)); const fall = (t) => (100 * t) / 2000 / T1;
      return [{ title: T('Galat (%)', 'Error (%)'), x, xName: 'ns', range: [0, 5], series: [{ name: T('total', 'total'), y: x.map((t) => clip(noise(t) + fall(t), 0, 5)) }, { name: T('derau', 'noise'), y: x.map((t) => clip(noise(t), 0, 5)) }, { name: T('jatuh', 'decay'), y: x.map((t) => clip(fall(t), 0, 5)) }] }]; },
  },
  'qs-osilasi': {
    param: { label: T('Selisih frekuensi (MHz)', 'Detuning (MHz)'), min: 0, max: 60, step: 2, value: 10 },
    make: (d) => { const x = span(0, 100, 400); const p = (v) => x.map((t) => { const w = hypot(25, v); return (625 / (w * w)) * sin(PI * w * t * 1e-3) ** 2; });
      return [{ title: 'P₁', x, xName: 'ns', range: [0, 1.1], series: [{ name: `δ = ${d} MHz`, y: p(d) }, { name: T('resonansi', 'on resonance'), y: p(0) }] }]; },
  },
  'qs-gabungan': {
    param: { label: T('Selisih frekuensi / Ω', 'Detuning / Ω'), min: 0, max: 0.3, step: 0.02, value: 0 },
    make: (d) => { const x = span(-20, 20, 160);
      const run = (list) => x.map((e) => { let v = [0, 0, 1]; const a = 1 + e / 100; const w = hypot(a, d); for (const [phase, angle] of list) v = turn(v, [(a * cos(phase)) / w, (a * sin(phase)) / w, d / w], angle * w); return clip(50 * (1 + v[2]), 0, 15); });
      return [{ title: T('Galat pembalikan (%)', 'Error of the flip (%)'), x, xName: '%', range: [0, 15], series: [{ name: T('pulsa π biasa', 'plain π pulse'), y: run([[0, PI]]) }, { name: '90ₓ 180ᵧ 90ₓ', y: run([[0, PI / 2], [PI / 2, PI], [0, PI / 2]]) }] }]; },
  },
  'qs-panah': {
    param: { label: 'T₂ / T₁', min: 0.1, max: 2, step: 0.1, value: 0.8 },
    make: (k) => { const x = span(0, 5, 250); const [rx, rz] = [(t) => exp(-t / k), (t) => 1 - exp(-t)];
      return [{ title: T('Panah Bloch', 'The Bloch arrow'), x, xName: 't/T₁', range: [0, 1.1], series: [{ name: 'r_x', y: x.map(rx) }, { name: 'r_z', y: x.map(rz) }, { name: T('panjang', 'length'), y: x.map((t) => hypot(rx(t), rz(t))) }] }]; },
  },
  'qs-bell': {
    param: { label: T('Kemurnian v', 'Purity v'), min: 0.5, max: 1, step: 0.02, value: 1 },
    make: (v) => { const x = span(0, 90, 180); const E = (a, b) => v * cos(((a - b) * PI) / 180);
      return [{ title: 'S', x, xName: '°', range: [0, 3], series: [{ name: T('kuantum', 'quantum'), y: x.map((b) => E(0, b) + E(0, -b) + E(90, b) - E(90, -b)) }, { name: T('batas klasik', 'classical bound'), y: x.map(() => 2) }] }]; },
  },
  'qs-luruh': {
    param: { label: T('Galat per gerbang (%)', 'Error per gate (%)'), min: 0.05, max: 1, step: 0.05, value: 0.2 },
    make: (r) => { const x = span(0, 500, 250); const p = 1 - (2 * r) / 100;
      return [{ title: T('Peluang kembali ke 0', 'Chance of returning to 0'), x, xName: 'm', range: [0.4, 1], series: [{ name: T('siap dan baca sempurna', 'perfect preparation and readout'), y: x.map((m) => 0.5 + 0.5 * p ** m) }, { name: T('dengan galat 3%', 'with 3% error'), y: x.map((m) => 0.5 + 0.47 * p ** m) }] }]; },
  },
  'qs-jarak': {
    param: { label: T('k untuk Y₀ = 10⁻ᵏ', 'k for Y₀ = 10⁻ᵏ'), min: 4, max: 9, step: 0.5, value: 6 },
    make: (k) => { const x = span(0, 400, 400);
      return [{ title: T('log₁₀ kunci per pulsa', 'log₁₀ of key per pulse'), x, xName: 'km', range: [-9, 1], series: [{ name: 'BB84', y: x.map((L) => { const r = keyRate(L, 10 ** -k); return r > 0 ? clip(log10(r), -9, 1) : null; }) }, { name: 'PLOB', y: x.map((L) => (L ? clip(log10(-log2(1 - 10 ** (-0.02 * L))), -9, 1) : null)) }] }]; },
  },
  'qs-cari': {
    param: { label: T('Jumlah jawaban M', 'Number of answers M'), min: 1, max: 32, step: 1, value: 1 },
    make: (M) => { const x = span(0, 40, 40); const a = asin(sqrt(M / 256));
      return [{ title: T('Peluang benar', 'Chance of success'), x, xName: 'k', range: [0, 1.1], series: [{ name: T('Grover', 'Grover'), y: x.map((k) => sin((2 * k + 1) * a) ** 2) }, { name: T('tebak k+1 kali', 'k+1 random guesses'), y: x.map((k) => 1 - (1 - M / 256) ** (k + 1)) }] }]; },
  },
  'qs-ambang': {
    param: { label: T('Qubit n', 'Qubits n'), min: 3, max: 21, step: 2, value: 7 },
    make: (n) => { const x = span(0, 0.7, 280);
      return [{ title: T('Galat logis', 'Logical error'), x, xName: 'p', range: [0, 1], series: [{ name: `n = ${n}`, y: x.map((p) => majority(n, p)) }, { name: 'n = 1', y: x }] }]; },
  },
};

/** A quantum circuit as a diagram. Wires run left to right; an item is { at: column, on: wire, g: label } for a gate,
 *  { at, c: control, x: target } for a CNOT, { at, on, to, g } for a gate over several wires; `c` beside `g` puts a
 *  control dot on that wire. `end` stops a wire. */
const [LEFT, STEP, ROW] = [58, 58, 54];
export const circuit = (names, items, columns, { shift = 0, end = {} } = {}) => {
  const boxes = []; const arrows = []; const cuts = names.map(() => []);
  const [px, py] = [(c) => shift + LEFT + STEP * (c + 0.5), (w) => 32 + ROW * w];
  const put = (w, c, half) => cuts[w].push([px(c) - half, px(c) + half]);
  for (const i of items) {
    if (i.x !== undefined) {
      const s = i.x > i.c ? 1 : -1;
      boxes.push([px(i.at) - 6, py(i.c) - 6, 12, 12, '', 'navy'], [px(i.at) - 13, py(i.x) - 13, 26, 26, '+']);
      arrows.push({ plain: true, p: [[px(i.at), py(i.c) + 6 * s], [px(i.at), py(i.x) - 13 * s]] }); put(i.c, i.at, 6); put(i.x, i.at, 13);
    } else {
      const to = i.to ?? i.on; const half = i.half ?? 18;
      boxes.push([px(i.at) - half, py(i.on) - 17, 2 * half, 34 + ROW * (to - i.on), i.g, i.tone ?? 'gold']);
      for (let w = i.on; w <= to; w++) put(w, i.at, half);
      if (i.c !== undefined) { const s = i.c < i.on ? 1 : -1; boxes.push([px(i.at) - 6, py(i.c) - 6, 12, 12, '', 'navy']); arrows.push({ plain: true, p: [[px(i.at), py(i.c) + 6 * s], [px(i.at), s > 0 ? py(i.on) - 17 : py(to) + 17]] }); put(i.c, i.at, 6); }
    }
  }
  names.forEach((name, w) => {
    let x = shift + LEFT - 8; const stop = end[w] === undefined ? shift + LEFT + STEP * columns : px(end[w]);
    arrows.push({ p: [[x, py(w)], [x, py(w)]], plain: true, t: name, at: [x - 8, py(w) + 4], anchor: 'end' });
    for (const [a, b] of cuts[w].sort((p, q) => p[0] - q[0])) { if (a > x && a < stop) arrows.push({ plain: true, p: [[x, py(w)], [a, py(w)]] }); x = max(x, b); }
    if (stop > x) arrows.push({ plain: true, p: [[x, py(w)], [stop, py(w)]] });
  });
  return { boxes, arrows, px, py };
};
export const picture = (w, h, alt, ...parts) => ({ w, h, alt, boxes: parts.flatMap((p) => p.boxes), arrows: parts.flatMap((p) => p.arrows) });

export const QS_DIAGRAMS = {
  'qs-d-balik': picture(520, 118, T('CNOT yang diapit empat Hadamard sama dengan CNOT terbalik', 'A CNOT between four Hadamards equals a reversed CNOT'),
    circuit(['', ''], [{ at: 0, on: 0, g: 'H' }, { at: 0, on: 1, g: 'H' }, { at: 1, c: 0, x: 1 }, { at: 2, on: 0, g: 'H' }, { at: 2, on: 1, g: 'H' }], 3),
    { boxes: [], arrows: [{ p: [[284, 60], [298, 60]], plain: true }, { p: [[284, 66], [298, 66]], plain: true }] },
    circuit(['', ''], [{ at: 1, c: 1, x: 0 }], 3, { shift: 280 })),
  'qs-d-teleportasi': (() => {
    const c = circuit(['|ψ⟩', '|0⟩', '|0⟩'], [{ at: 0, on: 1, g: 'H' }, { at: 1, c: 1, x: 2 }, { at: 2, c: 0, x: 1 }, { at: 3, on: 0, g: 'H' }, { at: 4, on: 0, g: 'M1', tone: 'emerald' }, { at: 4, on: 1, g: 'M2', tone: 'emerald' }, { at: 4, on: 2, g: 'X' }, { at: 5, on: 2, g: 'Z' }], 6, { end: { 0: 4, 1: 4 } });
    c.arrows.push({ dash: true, p: [[c.px(4), c.py(1) + 17], [c.px(4), c.py(2) - 19]] }, { dash: true, p: [[c.px(4) + 18, c.py(0)], [c.px(5), c.py(0)], [c.px(5), c.py(2) - 19]] }, { plain: true, p: [[406, 140], [406, 140]], t: '|ψ⟩', at: [c.px(5) + 34, c.py(2) + 4], anchor: 'start' });
    return picture(450, 172, T('Rangkaian teleportasi tiga qubit', 'The teleportation circuit on three qubits'), c);
  })(),
  'qs-d-orakel': picture(400, 118, T('Hadamard, orakel, Hadamard, ukur; qubit bantu di |−⟩', 'Hadamards, oracle, Hadamards, measure; the helper qubit in |−⟩'),
    circuit(['|0…0⟩', '|−⟩'], [{ at: 0, on: 0, g: 'H⊗n', half: 22 }, { at: 1.5, on: 0, to: 1, g: T('orakel\nf', 'oracle\nf'), half: 34, tone: 'navy' }, { at: 3, on: 0, g: 'H⊗n', half: 22 }, { at: 4.2, on: 0, g: 'M', tone: 'emerald' }], 5.2, { end: { 0: 4.2 } })),
  'qs-d-sindrom': picture(450, 280, T('Dua qubit bantu mengukur paritas qubit 1-2 dan 2-3', 'Two helper qubits measure the parities of qubits 1-2 and 2-3'),
    circuit(['q1', 'q2', 'q3', '|0⟩', '|0⟩'], [{ at: 0, c: 0, x: 3 }, { at: 1, c: 1, x: 3 }, { at: 2, c: 1, x: 4 }, { at: 3, c: 2, x: 4 }, { at: 4.4, on: 3, g: 'Z1Z2', half: 26, tone: 'emerald' }, { at: 4.4, on: 4, g: 'Z2Z3', half: 26, tone: 'emerald' }], 6, { end: { 3: 4.4, 4: 4.4 } })),
};
