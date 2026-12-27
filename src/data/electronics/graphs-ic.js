// Plots of the digital IC design lessons, merged into graphs.js; format in ../signals/graphs.js.
// Example technology: V = 1 V, V_T = 0.3 V, τ = 3 ps for a unit inverter.
const { exp, floor, log, log10, log2, max, sqrt } = Math;
const T = (id, en = id) => ({ id, en });
const VT = 0.3; const U = 0.02585;
const span = (a, b, n = 300) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const f0 = (x, d = 3) => String(Number(x.toPrecision(d)));
const clip = (v, low, high) => (v >= low && v <= high ? v : null);
/** Zero of a function that never falls; where it is flat at zero, the upper end. */
const rise = (f, a, b) => { for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; } return (a + b) / 2; };
/** Square-law current of a transistor of strength k with a little channel-length modulation. */
const mos = (k, vgs, vds, lambda = 0) => { const u = vgs - VT; if (u <= 0 || vds <= 0) return 0; return (vds < u ? k * (u * vds - (vds * vds) / 2) : (k * u * u) / 2) * (1 + lambda * vds); };
/** Levels of full adders that turn n rows into two. */
const levels = (n) => { let k = 0; for (let r = n; r > 2; r -= floor(r / 3)) k++; return k; };

export const IC_GRAPHS = {
  'ic-vtc': {
    param: { label: T('k PMOS / k NMOS'), min: 0.1, max: 4, step: 0.1, value: 1 },
    make: (r) => {
      const x = span(0, 1, 200); const out = x.map((v) => rise((o) => mos(200, v, o, 0.1) - mos(200 * r, 1 - v, 1 - o, 0.1), 0, 1)); const vm = (VT + sqrt(r) * (1 - VT)) / (1 + sqrt(r));
      return [
        { title: T(`Keluaran (V); beralih di ${f0(vm)} V`, `Output (V); switches at ${f0(vm)} V`), x, xName: 'vᵢ', xUnit: 'V', range: [0, 1], series: [{ name: T('keluaran', 'output'), y: out }, { name: 'vₒ = vᵢ', y: x }] },
        { title: T('Arus dari catu ke ground (µA)', 'Current from supply to ground (µA)'), x, xName: 'vᵢ', xUnit: 'V', series: [{ name: T('arus', 'current'), y: x.map((v, i) => mos(200, v, out[i], 0.1)) }] },
      ];
    },
  },
  'ic-rantai': {
    param: { label: T('Beban / masukan', 'Load / input'), min: 10, max: 5000, step: 10, value: 1000 },
    make: (F) => {
      const x = span(1, 10, 9); const y = x.map((n) => 3 * n * (F ** (1 / n) + 1)); const top = 3 * Math.min(...y); const best = x[y.indexOf(Math.min(...y))];
      return [{ title: T(`Tunda (ps); tercepat ${best} tahap, ${f0(Math.min(...y))} ps`, `Delay (ps); fastest with ${best} stages, ${f0(Math.min(...y))} ps`), x, xName: 'N', range: [0, top], series: [{ name: T('p = 1'), y: y.map((v) => clip(v, 0, top)) }, { name: T('p = 0'), y: x.map((n) => clip(3 * n * F ** (1 / n), 0, top)) }] }];
    },
  },
  'ic-energi': {
    param: { label: T('Aktivitas', 'Activity'), min: 0.01, max: 0.5, step: 0.01, value: 0.1 },
    make: (a) => {
      const x = span(0.15, 1); const on = (v) => log(1 + exp((v - VT) / (3 * U))) ** 2; const sw = (v) => a * v * v; const leak = (v) => (50 * v * v * on(0)) / on(v); const all = x.map((v) => sw(v) + leak(v)); const low = Math.min(...all);
      return [{ title: T(`log₁₀ energi; terkecil di ${f0(x[all.indexOf(low)])} V, ${f0(all.at(-1) / low)} kali di bawah 1 V`, `log₁₀ energy; least at ${f0(x[all.indexOf(low)])} V, ${f0(all.at(-1) / low)} times below 1 V`), x, xName: 'V', xUnit: 'V', range: [-5, 0], series: [{ name: T('jumlah', 'total'), y: all.map(log10) }, { name: T('pengalihan', 'switching'), y: x.map((v) => log10(sw(v))) }, { name: T('bocor', 'leakage'), y: x.map((v) => clip(log10(leak(v)), -5, 0)) }] }];
    },
  },
  'ic-elmore': {
    param: { label: T('Transistor seri', 'Transistors in series'), min: 1, max: 8, step: 1, value: 4 },
    make: (n) => {
      const total = (n * n + 5 * n) / 2; const x = span(0, 2.5 * total); const h = x[1] / 20; const c = Array.from({ length: n }, (_, i) => (i === n - 1 ? 3 * n : n)); let v = c.map(() => 1); const y = [];
      for (const _ of x) { // backward Euler down the ladder from ground, resistance 1/n per transistor
        y.push(v[n - 1]);
        for (let s = 0; s < 20; s++) { const [p, q] = [[], []]; for (let i = 0; i < n; i++) { const a = i ? n : 0; const d = c[i] / h + n + (i < n - 1 ? n : 0) - (i ? a * p[i - 1] : 0); p.push(i < n - 1 ? n / d : 0); q.push(((c[i] / h) * v[i] + (i ? a * q[i - 1] : 0)) / d); } const w = [...q]; for (let i = n - 2; i >= 0; i--) w[i] = q[i] + p[i] * w[i + 1]; v = w; }
      }
      return [{ title: T(`Tegangan keluaran (V); Elmore ${f0(total)} RC`, `Output voltage (V); Elmore ${f0(total)} RC`), x, xName: 't', xUnit: 'RC', range: [0, 1], series: [{ name: T('tumpukan', 'stack'), y }, { name: T('satu eksponensial', 'one exponential'), y: x.map((t) => exp(-t / total)) }] }];
    },
  },
  'ic-lewat': {
    param: { label: T('Ambang (V)', 'Threshold (V)'), min: 0.1, max: 0.5, step: 0.05, value: 0.3 },
    make: (vt) => {
      const x = span(0, 1); const u = 1 - vt; const h = 1 / 6000; let v = 0; const both = [];
      for (const _ of x) { both.push(v); for (let i = 0; i < 20; i++) { const w = max(0, u - v); const d = 1 - v; const p = d < u ? u * d - (d * d) / 2 : (u * u) / 2; v += h * (10 * w * w + 10 * p); } }
      return [{ title: T(`Tegangan (V); NMOS sendirian berhenti di ${f0(u)} V`, `Voltage (V); an NMOS alone stops at ${f0(u)} V`), x, xName: 't', xUnit: 'ns', range: [0, 1], series: [{ name: T('NMOS saja', 'NMOS alone'), y: x.map((t) => u - 1 / (1 / u + 10 * t)) }, { name: T('NMOS dan PMOS', 'NMOS and PMOS'), y: both }, { name: 'V − V_T', y: x.map(() => u) }] }];
    },
  },
  'ic-bagi': {
    param: { label: T('Ambang (V)', 'Threshold (V)'), min: 0.05, max: 0.6, step: 0.05, value: 0.3 },
    make: (vt) => {
      const x = span(0, 1.5); const edge = vt / (1 - vt); const drop = (r) => (r <= edge ? r * (1 - vt) : r / (1 + r));
      return [{ title: T(`Penurunan (V); NMOS menutup sendiri sampai rasio ${f0(edge)}`, `Drop (V); the NMOS shuts itself off up to a ratio of ${f0(edge)}`), x, xName: 'Cₐ/C_L', range: [0, 0.8], series: [{ name: T('dengan ambang', 'with threshold'), y: x.map(drop) }, { name: T('tanpa ambang', 'without threshold'), y: x.map((r) => r / (1 + r)) }] }];
    },
  },
  'ic-jalur': {
    param: { label: T('Beban akhir / masukan', 'Final load / input'), min: 5, max: 200, step: 5, value: 60 },
    make: (H) => {
      const x = span(0.5, 15); const d = (s) => 2 * s + 2 * sqrt(((20 / 9) * H) / s) + 5; const F = (40 / 9) * H; const best = F ** (1 / 3) / 2;
      return [{ title: T(`Tunda (τ); terbaik ${f0(d(best))} di ukuran ${f0(best)}`, `Delay (τ); best ${f0(d(best))} at size ${f0(best)}`), x, xName: 'NOR', range: [0, 60], series: [{ name: T('jalur', 'path'), y: x.map((s) => clip(d(s), 0, 60)) }, { name: T('terbaik', 'best'), y: x.map(() => d(best)) }] }];
    },
  },
  'ic-adder': {
    param: { label: T('Kawat (τ per bit)', 'Wire (τ per bit)'), min: 0, max: 0.6, step: 0.05, value: 0.1 },
    make: (w) => {
      const x = span(8, 128); const m = (n) => log2(n); const ks = (n) => 8 + 5 * m(n) + w * (n - 1); const bk = (n) => 8 + 5 * (2 * m(n) - 1) + w * (1.5 * n - 2);
      return [{ title: T(`Tunda (τ); 64 bit: Kogge-Stone ${f0(ks(64))}, Brent-Kung ${f0(bk(64))}`, `Delay (τ); 64 bits: Kogge-Stone ${f0(ks(64))}, Brent-Kung ${f0(bk(64))}`), x, xName: 'n', xUnit: 'bit', range: [0, 200], series: [{ name: T('berantai', 'ripple'), y: x.map((n) => clip(4 * n + 8, 0, 200)) }, { name: T('lompat', 'skip'), y: x.map((n) => 8 + 4 * (2 * sqrt(2 * n) - 2) + w * n) }, { name: 'Brent-Kung', y: x.map((n) => clip(bk(n), 0, 200)) }, { name: 'Kogge-Stone', y: x.map(ks) }] }];
    },
  },
  'ic-reduksi': {
    param: { label: T('Harga sandi Booth (full adder)', 'Price of Booth recoding (full adders)'), min: 0, max: 3, step: 0.25, value: 0.75 },
    make: (c) => {
      const x = span(4, 64, 60);
      return [{ title: T(`Tunda dalam full adder; 64 bit: Wallace ${levels(64)}, dengan Booth ${f0(levels(32) + c)}`, `Delay in full adders; 64 bits: Wallace ${levels(64)}, with Booth ${f0(levels(32) + c)}`), x, xName: 'n', xUnit: 'bit', range: [0, 20], series: [{ name: T('larik', 'array'), y: x.map((n) => clip(n - 2, 0, 20)) }, { name: 'Wallace', y: x.map(levels) }, { name: 'Wallace + Booth', y: x.map((n) => levels(Math.ceil(n / 2)) + c) }] }];
    },
  },
  'ic-setup': {
    param: { label: T('τ (ps)'), min: 4, max: 24, step: 1, value: 12 },
    make: (tau) => {
      const x = span(10.2, 80); const cq = (s) => 30 - tau * log(1 - exp(-(s - 10) / tau)); const at = 10 + tau * Math.LN2;
      return [{ title: T(`Waktu (ps); setup terbaik ${f0(at)}, data ke Q ${f0(at + cq(at))}`, `Time (ps); best setup ${f0(at)}, data-to-Q ${f0(at + cq(at))}`), x, xName: 's', xUnit: 'ps', range: [0, 120], series: [{ name: T('clock ke Q', 'clock-to-Q'), y: x.map((s) => clip(cq(s), 0, 120)) }, { name: T('data ke Q', 'data-to-Q'), y: x.map((s) => clip(s + cq(s), 0, 120)) }] }];
    },
  },
  'ic-mtbf': {
    param: { label: T('τ (ps)'), min: 5, max: 60, step: 1, value: 15 },
    make: (tau) => {
      const x = span(0.5, 5); const years = (k) => (f) => (((k - 1) * (1000 / f - 50)) / tau) / Math.LN10 - log10(20e-12 * f * 1e9 * f * 1e8 * 3.156e7);
      return [{ title: T(`log₁₀ MTBF (tahun); 2 GHz: ${f0(years(2)(2))}, ${f0(years(3)(2))}, ${f0(years(4)(2))}`, `log₁₀ MTBF (years); 2 GHz: ${f0(years(2)(2))}, ${f0(years(3)(2))}, ${f0(years(4)(2))}`), x, xName: 'f', xUnit: 'GHz', range: [-16, 40], series: [2, 3, 4].map((k) => ({ name: T(`${k} flip-flop`, `${k} flip-flops`), y: x.map((f) => clip(years(k)(f), -16, 40)) })) }];
    },
  },
  'ic-ulang': {
    param: { label: T('Ukuran / optimal', 'Size / optimal'), min: 0.2, max: 2, step: 0.1, value: 1 },
    make: (s) => {
      const x = span(0.3, 4); const a = sqrt(1.38 * 0.38); const full = 2 * a + 1.38; const extra = 2 * sqrt(0.38 / 1.38); const d = (l) => (a * (1 / l + l) + 0.69 * (1 / s + s)) / full; const e = (l) => (1 + (extra * s) / l) / (1 + extra);
      return [{ title: T(`Relatif terhadap optimum waktu; jarak 1: tunda ${f0(d(1))}, energi ${f0(e(1))}`, `Relative to the time optimum; spacing 1: delay ${f0(d(1))}, energy ${f0(e(1))}`), x, xName: 'ℓ/ℓ*', range: [0, 3], series: [{ name: T('tunda', 'delay'), y: x.map((l) => clip(d(l), 0, 3)) }, { name: T('energi', 'energy'), y: x.map((l) => clip(e(l), 0, 3)) }] }];
    },
  },
  'ic-skew': {
    param: { label: T('Periode (ps)', 'Period (ps)'), min: 280, max: 420, step: 10, value: 330 },
    make: (P) => {
      const x = span(-60, 60);
      return [{ title: T(`Kelonggaran (ps); setup butuh skew di atas ${310 - P} ps`, `Slack (ps); setup needs skew above ${310 - P} ps`), x, xName: 'δ', xUnit: 'ps', range: [-100, 200], series: [{ name: 'setup', y: x.map((d) => P - 310 + d) }, { name: T('hold (logika 30 ps)', 'hold (30 ps of logic)'), y: x.map((d) => 25 + 30 - 8 - d) }] }];
    },
  },
  'ic-sram': {
    param: { label: T('β'), min: 0.3, max: 4, step: 0.1, value: 1.5 },
    make: (beta) => {
      const x = span(0, 1, 160); const f = (v) => rise((o) => beta * mos(1, v, o) - mos(0.5, 1 - v, 1 - o) - (o < 1 - VT ? ((1 - VT - o) ** 2) / 2 : 0), 0, 1); const low = f(1); const lift = (1 - VT) * (1 - sqrt(beta / (1 + beta)));
      return [{ title: T(`Kedua sisi sel (V); angka 0 terangkat ke ${f0(1e3 * lift)} mV`, `The two sides of the cell (V); the 0 is lifted to ${f0(1e3 * lift)} mV`), x, xName: 'v₁', xUnit: 'V', range: [0, 1], series: [{ name: T('inverter 1'), y: x.map(f) }, { name: T('inverter 2'), y: x.map((v) => (v < low ? null : v === 1 ? 0 : rise((w) => v - f(w), 0, 1))) }] }];
    },
  },
  'ic-dvfs': {
    param: { label: T('Daya tetap (W)', 'Fixed power (W)'), min: 0.05, max: 0.8, step: 0.05, value: 0.2 },
    make: (P) => {
      const x = span(0.25, 1); const best = (P / 1.6) ** (1 / 3);
      return [{ title: T(`Energi (J) untuk satu kerja, tenggat 4 s; kecepatan kritis ${f0(best)}`, `Energy (J) for one unit of work, deadline 4 s; critical speed ${f0(best)}`), x, xName: 's', range: [0, 4], series: [{ name: T('boleh tidur', 'may sleep'), y: x.map((s) => P / s + 0.8 * s * s) }, { name: T('harus menyala', 'must stay on'), y: x.map((s) => clip(4 * P + 0.8 * s * s, 0, 4)) }] }];
    },
  },
  'ic-uji': {
    param: { label: T('Masukan gerbang tersulit', 'Inputs of the hardest gate'), min: 4, max: 20, step: 1, value: 12 },
    make: (n) => {
      const x = span(0, 6).map((e) => 10 ** e); const seen = (p) => (N) => 100 * (1 - (1 - p) ** N); const [easy, hard] = [seen(0.25), seen(2 ** -n)];
      return [{ title: T(`Cakupan (%); 99% cacat sulit butuh ${f0((2 * log(10)) / 2 ** -n)} vektor`, `Coverage (%); 99% of the hard faults takes ${f0((2 * log(10)) / 2 ** -n)} vectors`), x, xName: 'N', logX: true, range: [0, 100], series: [{ name: T('semua', 'all'), y: x.map((N) => 0.9 * easy(N) + 0.1 * hard(N)) }, { name: T('mudah, 90%', 'easy, 90%'), y: x.map(easy) }, { name: T('sulit, 10%', 'hard, 10%'), y: x.map(hard) }] }];
    },
  },
};
