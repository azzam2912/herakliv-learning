// Practice problems with random numbers for the physics track, one per lesson; format in ../signals/problems.js.
// tests/physics.test.js works out every answer another way. g = 9.8 m/s².
import { EM_PROBLEMS } from './problems-em.js';
import { EG_PROBLEMS } from './problems-eg.js';

const { PI, cos, exp, hypot, log, sin, sqrt, tan } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const rad = (d) => (d * PI) / 180;
const g = 9.8;

export const PHYSICS_PROBLEMS = [
  {
    id: 'lempar-tebing', level: 'fi-gerak', lesson: 'fi-kinematika', title: T('Lemparan dari tebing', 'Thrown from a cliff'),
    make(rng) {
      const v = int(rng, 8, 30); const a = int(rng, 2, 13) * 5; const h = int(rng, 5, 60);
      const up = v * sin(rad(a)); const t = (up + sqrt(up * up + 2 * g * h)) / g; const answer = v * cos(rad(a)) * t;
      return {
        given: { v, a, h }, unit: '', answer,
        ask: T(`Batu dilempar dari tepi tebing setinggi ${h} m dengan laju ${v} m/s, $${a}°$ di atas mendatar. Sejauh apa dari kaki tebing ia jatuh (m)?`, `A stone is thrown from the edge of a ${h} m cliff at ${v} m/s, $${a}°$ above the horizontal. How far from the foot of the cliff does it land (m)?`),
        steps: [`$${h} + ${f(up)}t - 4.9t^2 = 0 \\Rightarrow t = \\frac{${f(up)}+\\sqrt{${f(up)}^2+2\\cdot9.8\\cdot${h}}}{9.8} = ${f(t)}\\ \\text{s}$`, `$x = ${v}\\cos${a}°\\cdot${f(t)} = ${f(answer)}\\ \\text{m}$`],
      };
    },
  },
  {
    id: 'meja-katrol', level: 'fi-gerak', lesson: 'fi-newton', title: T('Balok di meja, beban menggantung', 'Block on a table, load hanging'),
    make(rng) {
      const m = int(rng, 2, 9); const mu = int(rng, 1, 5) / 10; const M = int(rng, Math.floor(mu * m) + 1, 12);
      const a = ((M - mu * m) * g) / (M + m); const answer = M * (g - a);
      return {
        given: { m, mu, M }, unit: '', answer,
        ask: T(`Balok ${m} kg di meja ($\\mu = ${mu}$, statis dan kinetis) ditarik tali lewat katrol ringan oleh beban ${M} kg yang menggantung. Berapa tegangan talinya (N)?`, `A ${m} kg block on a table ($\\mu = ${mu}$, static and kinetic) is pulled over a light pulley by a hanging ${M} kg load. What is the tension in the string (N)?`),
        steps: [T(`Untuk seluruh sistem: $a = \\frac{(${M}-${mu}\\cdot${m})\\cdot9.8}{${M + m}} = ${f(a)}$ m/s².`, `For the whole system: $a = \\frac{(${M}-${mu}\\cdot${m})\\cdot9.8}{${M + m}} = ${f(a)}$ m/s².`), T(`Untuk beban saja: $T = ${M}(9.8-${f(a)}) = ${f(answer)}$ N, lebih kecil dari beratnya.`, `For the load alone: $T = ${M}(9.8-${f(a)}) = ${f(answer)}$ N, less than its weight.`)],
      };
    },
  },
  {
    id: 'tikungan-miring', level: 'fi-gerak', lesson: 'fi-melingkar', title: T('Tikungan miring', 'A banked bend'),
    make(rng) {
      const R = int(rng, 3, 20) * 10; const a = int(rng, 5, 25); const mu = int(rng, 2, 8) / 10; const k = (mu + tan(rad(a))) / (1 - mu * tan(rad(a))); const answer = sqrt(g * R * k);
      return {
        given: { R, a, mu }, unit: 'm/s', answer,
        ask: T(`Tikungan berjari-jari ${R} m dimiringkan $${a}°$, dengan $\\mu = ${mu}$. Berapa laju terbesar sebelum mobil tergelincir keluar?`, `A bend of radius ${R} m is banked at $${a}°$, with $\\mu = ${mu}$. What is the greatest speed before a car slides outwards?`),
        steps: [`$N(\\cos\\theta-\\mu\\sin\\theta) = mg,\\quad N(\\sin\\theta+\\mu\\cos\\theta) = \\frac{mv^2}{R}$`, `$v^2 = gR\\frac{\\tan\\theta+\\mu}{1-\\mu\\tan\\theta} = 9.8\\cdot${R}\\cdot${f(k)}$`, `$v = ${f(answer)}\\ \\text{m/s}$`],
      };
    },
  },
  {
    id: 'jatuh-udara', level: 'fi-gerak', lesson: 'fi-hambat', title: T('Jatuh dengan hambatan udara', 'Falling through air'),
    make(rng) {
      const u = int(rng, 10, 60); const h = int(rng, 5, 150); const answer = u * sqrt(1 - exp((-2 * g * h) / (u * u)));
      return {
        given: { u, h }, unit: 'm/s', answer,
        ask: T(`Benda dengan kecepatan akhir ${u} m/s (hambatan $\\propto v^2$) dijatuhkan dari ${h} m. Berapa lajunya saat sampai di tanah?`, `A body with terminal speed ${u} m/s (drag $\\propto v^2$) is dropped from ${h} m. How fast is it when it reaches the ground?`),
        steps: [T('Pakai $v\\frac{dv}{dy} = g\\left(1-\\frac{v^2}{v_t^2}\\right)$, yang linear di $v^2$.', 'Use $v\\frac{dv}{dy} = g\\left(1-\\frac{v^2}{v_t^2}\\right)$, which is linear in $v^2$.'), `$v^2 = v_t^2\\left(1-e^{-2gh/v_t^2}\\right) = ${u * u}\\left(1-e^{-${f((2 * g * h) / (u * u))}}\\right)$`, T(`$v = ${f(answer)}$ m/s. Tanpa udara ${f(sqrt(2 * g * h))} m/s.`, `$v = ${f(answer)}$ m/s. Without air it would be ${f(sqrt(2 * g * h))} m/s.`)],
      };
    },
  },
  {
    id: 'peluru-pecah', level: 'fi-kekal', lesson: 'fi-momentum', title: T('Peluru pecah di puncak', 'A shell bursts at the top'),
    make(rng) {
      const v = int(rng, 20, 90); const a = pick(rng, [30, 40, 45, 50, 60, 70]); const p = int(rng, 1, 4); const q = int(rng, 1, 5);
      const t = (v * sin(rad(a))) / g; const x = v * cos(rad(a)) * t; const w = ((p + q) / q) * v * cos(rad(a)); const answer = x + w * t;
      return {
        given: { v, a, p, q }, unit: '', answer,
        ask: T(`Peluru ditembakkan ${v} m/s pada $${a}°$ dan pecah di puncaknya jadi dua, dengan massa $${p}:${q}$. Bagian pertama jatuh lurus ke bawah dari diam. Di jarak berapa dari penembak bagian kedua mendarat (m)?`, `A shell is fired at ${v} m/s and $${a}°$ and bursts at the top into two parts with masses $${p}:${q}$. The first drops straight down from rest. How far from the gun does the second land (m)?`),
        steps: [T(`Puncaknya di $x = ${f(x)}$ m setelah ${f(t)} s, dan jatuhnya sama lama.`, `The top is at $x = ${f(x)}$ m after ${f(t)} s, and the fall takes as long.`), `$${q}\\,w = ${p + q}\\cdot${f(v * cos(rad(a)))} \\Rightarrow w = ${f(w)}\\ \\text{m/s}$`, `$x = ${f(x)} + ${f(w)}\\cdot${f(t)} = ${f(answer)}\\ \\text{m}$`],
      };
    },
  },
  {
    id: 'roket-tegak', level: 'fi-kekal', lesson: 'fi-massa', title: T('Roket lepas landas', 'A rocket taking off'),
    make(rng) {
      const u = int(rng, 22, 44) * 100; const m = int(rng, 10, 60) * 10; const part = int(rng, 60, 90); const t = int(rng, 6, 15) * 10;
      const fuel = (m * part) / 100; const ratio = m / (m - fuel); const rate = fuel / t;
      if ((u * rate) / m < 11) return this.make(rng);
      const answer = u * log(ratio) - g * t;
      return {
        given: { u, m, part, t }, unit: 'm/s', answer,
        ask: T(`Roket ${m} ton membakar ${part}% massanya dalam ${t} s dengan laju gas ${u} m/s, naik tegak. Abaikan udara dan perubahan $g$. Berapa lajunya saat bahan bakarnya habis?`, `A ${m} tonne rocket burns ${part}% of its mass in ${t} s with exhaust speed ${u} m/s, going straight up. Ignore air and changes in $g$. How fast is it at burnout?`),
        steps: [`$m\\dot v = u|\\dot m| - mg \\Rightarrow v = u\\ln\\frac{m_0}{m_1} - gt$`, `$v = ${u}\\ln${f(ratio)} - 9.8\\cdot${t} = ${f(u * log(ratio))} - ${f(g * t)} = ${f(answer)}\\ \\text{m/s}$`],
      };
    },
  },
  {
    id: 'pegas-lereng', level: 'fi-kekal', lesson: 'fi-kerja', title: T('Pegas mendorong ke atas lereng', 'A spring launch up a slope'),
    make(rng) {
      const m = int(rng, 2, 20) / 10; const k = int(rng, 2, 12) * 100; const x = int(rng, 10, 25) / 100; const a = int(rng, 15, 45); const mu = int(rng, 1, 4) / 10;
      const E = (k * x * x) / 2; const F = m * g * (sin(rad(a)) + mu * cos(rad(a))); const answer = E / F;
      if (answer < x * 1.3) return this.make(rng);
      return {
        given: { m, k, x, a, mu }, unit: '', answer,
        ask: T(`Pegas $k = ${k}$ N/m yang ditekan ${f(x * 100)} cm mendorong balok ${m} kg ke atas lereng $${a}°$ dengan $\\mu = ${mu}$. Sejauh apa balok itu naik di sepanjang lereng, dihitung dari posisi tertekan (m)?`, `A spring $k = ${k}$ N/m compressed ${f(x * 100)} cm pushes a ${m} kg block up a $${a}°$ slope with $\\mu = ${mu}$. How far along the slope does it get, from the compressed position (m)?`),
        steps: [`$\\frac12kx^2 = ${f(E)}\\ \\text{J}$`, T(`Tiap meter lereng memakan $mg(\\sin\\theta+\\mu\\cos\\theta) = ${f(F)}$ J.`, `Each metre of slope costs $mg(\\sin\\theta+\\mu\\cos\\theta) = ${f(F)}$ J.`), `$d = \\frac{${f(E)}}{${f(F)}} = ${f(answer)}\\ \\text{m}$`],
      };
    },
  },
  {
    id: 'lembah-potensial', level: 'fi-kekal', lesson: 'fi-potensial', title: T('Ayunan di dasar lembah', 'Oscillating in a valley'),
    make(rng) {
      const a = int(rng, 1, 9); const b = int(rng, 2, 12); const m = int(rng, 1, 20) / 10; const x0 = (2 * a) / b; const stiff = b ** 4 / (8 * a ** 3); const answer = sqrt(stiff / m);
      return {
        given: { a, b, m }, unit: 'rad/s', answer,
        ask: T(`Partikel ${m} kg bergerak di $U(x) = \\frac{${a}}{x^2} - \\frac{${b}}{x}$ (J, $x>0$ dalam m). Berapa frekuensi sudut ayunan kecilnya?`, `A ${m} kg particle moves in $U(x) = \\frac{${a}}{x^2} - \\frac{${b}}{x}$ (J, $x>0$ in m). What is the angular frequency of small oscillations?`),
        steps: [`$U' = -\\frac{${2 * a}}{x^3}+\\frac{${b}}{x^2} = 0 \\Rightarrow x_0 = ${f(x0)}$`, `$U''(x_0) = \\frac{${6 * a}}{x_0^4}-\\frac{${2 * b}}{x_0^3} = ${f(stiff)}\\ \\text{N/m}$`, `$\\omega = \\sqrt{\\frac{${f(stiff)}}{${m}}} = ${f(answer)}\\ \\text{rad/s}$`],
      };
    },
  },
  {
    id: 'panas-tumbukan', level: 'fi-kekal', lesson: 'fi-tumbukan', title: T('Panas dari tumbukan', 'Heat from a collision'),
    make(rng) {
      const m = int(rng, 1, 9); const M = int(rng, 1, 9); const v = int(rng, 3, 12); const w = int(rng, -6, 2); const e = int(rng, 0, 9) / 10;
      const mu = (m * M) / (m + M); const answer = (mu * (v - w) ** 2 * (1 - e * e)) / 2;
      return {
        given: { m, M, v, w, e }, unit: 'J', answer,
        ask: T(`Benda ${m} kg berkecepatan ${v} m/s menumbuk benda ${M} kg berkecepatan ${w} m/s, segaris, dengan $e = ${e}$. Berapa energi yang jadi panas?`, `A ${m} kg body at ${v} m/s hits a ${M} kg body at ${w} m/s along a line, with $e = ${e}$. How much energy turns to heat?`),
        steps: [`$\\mu = \\frac{${m}\\cdot${M}}{${m + M}} = ${f(mu)}\\ \\text{kg},\\quad u = ${v - w}\\ \\text{m/s}$`, `$\\Delta K = \\frac12\\mu u^2(1-e^2) = \\frac12\\cdot${f(mu)}\\cdot${(v - w) ** 2}\\cdot${f(1 - e * e)} = ${f(answer)}\\ \\text{J}$`],
      };
    },
  },
  {
    id: 'bandul-fisis', level: 'fi-putar', lesson: 'fi-rotasi', title: T('Batang dengan beban di ujungnya', 'A rod with a weight at its end'),
    make(rng) {
      const L = int(rng, 4, 20) / 10; const M = int(rng, 1, 20) / 10; const m = int(rng, 1, 20) / 10; const I = (M * L * L) / 3 + m * L * L; const D = (M * L) / 2 + m * L; const answer = 2 * PI * sqrt(I / (D * g));
      return {
        given: { L, M, m }, unit: 's', answer,
        ask: T(`Batang seragam ${M} kg sepanjang ${L} m digantung di satu ujung, dengan beban titik ${m} kg di ujung lainnya. Berapa periode ayunan kecilnya?`, `A uniform ${M} kg rod, ${L} m long, hangs from one end with a ${m} kg point weight at the other. What is the period of small swings?`),
        steps: [`$I = \\frac13ML^2+mL^2 = ${f(I)}\\ \\text{kg m}^2$`, T(`Torsi per radian: $g\\left(M\\frac L2+mL\\right) = ${f(D * g)}$ N m.`, `Torque per radian: $g\\left(M\\frac L2+mL\\right) = ${f(D * g)}$ N m.`), `$T = 2\\pi\\sqrt{\\frac{${f(I)}}{${f(D * g)}}} = ${f(answer)}\\ \\text{s}$`],
      };
    },
  },
  {
    id: 'tarik-tali', level: 'fi-putar', lesson: 'fi-sudut', title: T('Keping ditarik ke dalam', 'A puck pulled inwards'),
    make(rng) {
      const m = int(rng, 1, 20) / 10; const v = int(rng, 1, 8); const r = int(rng, 5, 15) / 10; const s = int(rng, 2, r * 10 - 1) / 10; const w = (v * r) / s; const answer = (m * (w * w - v * v)) / 2;
      return {
        given: { m, v, r, s }, unit: 'J', answer,
        ask: T(`Keping ${m} kg melingkar di meja licin dengan laju ${v} m/s di ujung tali yang lewat lubang di pusatnya. Tali ditarik dari jari-jari ${r} m ke ${s} m. Berapa kerja tarikannya?`, `A ${m} kg puck circles on a smooth table at ${v} m/s on a string through a hole at the centre. The string is pulled in from radius ${r} m to ${s} m. How much work does the pull do?`),
        steps: [T(`Tegangan tali tidak punya torsi terhadap lubang, jadi $rv$ tetap: $v' = ${f(w)}$ m/s.`, `The tension has no torque about the hole, so $rv$ is constant: $v' = ${f(w)}$ m/s.`), `$W = \\frac12\\cdot${m}\\left(${f(w)}^2-${v}^2\\right) = ${f(answer)}\\ \\text{J}$`],
      };
    },
  },
  {
    id: 'amplitudo-paksa', level: 'fi-putar', lesson: 'fi-osilasi', title: T('Amplitudo osilasi paksa', 'Amplitude of a driven oscillation'),
    make(rng) {
      const m = int(rng, 1, 20) / 10; const k = int(rng, 2, 40) * 10; const b = int(rng, 2, 20) / 10; const F = int(rng, 1, 10); const w = int(rng, 3, 25);
      const p = k - m * w * w; const answer = (100 * F) / hypot(p, b * w);
      return {
        given: { m, k, b, F, w }, unit: '', answer,
        ask: T(`$m = ${m}$ kg, $k = ${k}$ N/m, $b = ${b}$ kg/s didorong gaya ${F} N beramplitudo tetap dengan $\\omega = ${w}$ rad/s. Setelah transiennya hilang, berapa amplitudo geraknya (cm)?`, `$m = ${m}$ kg, $k = ${k}$ N/m, $b = ${b}$ kg/s is driven by a force of amplitude ${F} N at $\\omega = ${w}$ rad/s. Once the transient has gone, what is the amplitude of the motion (cm)?`),
        steps: [`$A = \\frac{F_0}{\\sqrt{(k-m\\omega^2)^2+(b\\omega)^2}}$`, `$k-m\\omega^2 = ${f(p)},\\quad b\\omega = ${f(b * w)}$`, `$A = \\frac{${F}}{${f(hypot(p, b * w))}}\\ \\text{m} = ${f(answer)}\\ \\text{cm}$`],
      };
    },
  },
  ...EM_PROBLEMS,
  ...EG_PROBLEMS,
];
