// Plots of the physics lessons; format in ../signals/graphs.js.
const { PI, abs, atan2, cos, cosh, exp, hypot, sin, sinh, sqrt, tan } = Math;
const T = (id, en = id) => ({ id, en });
const span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
const g = 9.8;

/** Height over distance of a ball thrown at 30 m/s and 45° with quadratic drag of terminal speed `end`, read off at xs. */
const flight = (end, xs) => {
  let [x, y, vx, vy] = [0, 0, 30 * cos(PI / 4), 30 * sin(PI / 4)]; const dt = 0.002; const path = [[0, 0]];
  while (y >= 0 && path.length < 9000) { const s = (g * hypot(vx, vy)) / end ** 2; vx -= s * vx * dt; vy -= (g + s * vy) * dt; x += vx * dt; y += vy * dt; path.push([x, y]); }
  let k = 0; return xs.map((u) => { while (k < path.length - 2 && path[k + 1][0] < u) k++; const [[a, p], [b, q]] = [path[k], path[k + 1]]; return u > b ? null : Math.max(0, p + ((q - p) * (u - a)) / (b - a)); });
};

/** Free decay from x = 1 at rest with natural frequency 1 and damping c. */
export const decay = (c, t) => {
  const d = 1 - (c * c) / 4;
  if (abs(d) < 1e-9) return exp(-t) * (1 + t);
  const w = sqrt(abs(d));
  return exp((-c * t) / 2) * (d > 0 ? cos(w * t) + (c / (2 * w)) * sin(w * t) : cosh(w * t) + (c / (2 * w)) * sinh(w * t));
};

export const GRAPHS = {
  'fi-lintasan': {
    param: { label: T('Sudut lempar', 'Launch angle'), min: 5, max: 85, step: 5, value: 45, show: (k) => `${k}°` },
    make: (k) => {
      const x = span(0, 42, 420); const v2 = 400; const path = (a) => x.map((u) => { const y = u * tan(a) - ((g * u * u) / (2 * v2)) * (1 + tan(a) ** 2); return y < 0 ? null : y; });
      return [{ title: T('Tinggi terhadap jarak (m)', 'Height against distance (m)'), x, xName: 'x (m)', range: [0, 21.5], series: [{ name: T('lintasan', 'path'), y: path((k * PI) / 180) }, { name: T('parabola batas', 'limiting parabola'), y: x.map((u) => { const y = v2 / (2 * g) - (g * u * u) / (2 * v2); return y < 0 ? null : y; }) }] }];
    },
  },
  'fi-hambat': {
    param: { label: T('Kecepatan akhir (m/s)', 'Terminal speed (m/s)'), min: 10, max: 100, step: 5, value: 30 },
    make: (k) => {
      const x = span(0, 92, 460);
      return [{ title: T('Tinggi terhadap jarak (m)', 'Height against distance (m)'), x, xName: 'x (m)', range: [0, 25], series: [{ name: T('dengan udara', 'with air'), y: flight(k, x) }, { name: T('tanpa udara', 'without air'), y: x.map((u) => { const y = u - (g * u * u) / 900; return y < 0 ? null : y; }) }] }];
    },
  },
  'fi-potensial': {
    param: { label: T('Nilai a', 'Value of a'), min: -1, max: 2, step: 0.1, value: 1 },
    make: (a) => {
      const x = span(-2, 2, 400); const clip = (y, m) => (abs(y) <= m ? y : null);
      return [
        { title: T('Energi potensial', 'Potential energy'), x, xName: 'x', range: [-1.2, 2], series: [{ name: T('U(x)'), y: x.map((u) => clip(u ** 4 / 4 - (a * u * u) / 2, 2)) }] },
        { title: T('Gaya: minus kemiringannya', 'Force: minus its slope'), x, xName: 'x', range: [-3, 3], series: [{ name: T('F(x)'), y: x.map((u) => clip(a * u - u ** 3, 3)) }] },
      ];
    },
  },
  'fi-tumbukan': {
    param: { label: T('Restitusi e', 'Restitution e'), min: 0, max: 1, step: 0.05, value: 1 },
    make: (e) => {
      const x = span(0, 10, 400);
      return [{ title: T('Bagian energi peluru yang...', 'Share of the projectile\'s energy that is...'), x, xName: 'm₂/m₁', range: [0, 1.02], series: [{ name: T('pindah ke sasaran', 'passed to the target'), y: x.map((r) => (r * (1 + e) ** 2) / (1 + r) ** 2) }, { name: T('jadi panas', 'turned to heat'), y: x.map((r) => (r * (1 - e * e)) / (1 + r)) }] }];
    },
  },
  'fi-osilasi': {
    param: { label: T('Redaman γ', 'Damping γ'), min: 0, max: 5, step: 0.1, value: 0.4 },
    make: (c) => {
      const t = span(0, 20, 500);
      return [{ title: T('Simpangan terhadap waktu', 'Displacement against time'), x: t, xName: 't', range: [-1.05, 1.05], series: [{ name: T('x(t)'), y: t.map((u) => decay(c, u)) }, { name: T('redaman kritis', 'critical damping'), y: t.map((u) => decay(2, u)) }] }];
    },
  },
  'fi-resonansi': {
    param: { label: T('Faktor kualitas Q', 'Quality factor Q'), min: 0.5, max: 12, step: 0.5, value: 5 },
    make: (Q) => {
      const w = span(0, 2, 400);
      return [
        { title: T('Amplitudo dibagi simpangan statis', 'Amplitude over static displacement'), x: w, xName: 'ω/ω₀', series: [{ name: T('A(ω)'), y: w.map((u) => 1 / hypot(1 - u * u, u / Q)) }] },
        { title: T('Keterlambatan fase (°)', 'Phase lag (°)'), x: w, xName: 'ω/ω₀', range: [0, 185], series: [{ name: T('δ'), y: w.map((u) => (180 * atan2(u / Q, 1 - u * u)) / PI) }] },
      ];
    },
  },
};

/** Home page picture: an ellipse with the Sun at a focus, and three sectors swept in equal times. */
export const ORBITS = (() => {
  const [a, e] = [78, 0.75]; const b = a * sqrt(1 - e * e); const sun = [120 + a * e, 60];
  const at = (u) => [120 + a * cos(u), 60 - b * sin(u)];
  const when = (M) => { let u = M; for (let i = 0; i < 60; i++) u -= (u - e * sin(u) - M) / (1 - e * cos(u)); return u; };
  return { sun, path: span(0, 2 * PI, 90).slice(0, -1).map(at), sweeps: [0, 0.32, 0.68].map((s) => span(s - 0.05, s + 0.05, 20).map((x) => at(when(2 * PI * x)))) };
})();
