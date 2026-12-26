// Practice problems with random numbers for the electricity and magnetism lessons, one per lesson; format in ../signals/problems.js.
// tests/electromagnetism.test.js works out every answer another way.
const { PI, abs, asin, exp, log, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const nonzero = (rng, m) => pick(rng, [-1, 1]) * int(rng, 1, m);
const f = (x, d = 4) => { const [m, e] = Number(x.toPrecision(d)).toString().split('e'); return e ? `${m}\\cdot10^{${Number(e)}}` : m; };
const T = (id, en = id) => ({ id, en });
const K = 8.988; const E0 = 8.854;

export const EM_PROBLEMS = [
  {
    id: 'medan-cincin', level: 'em-muatan', lesson: 'em-medan', title: T('Di sumbu sebuah cincin', 'On the axis of a ring'),
    make(rng) {
      const [Q, R, z] = [int(rng, 1, 20), int(rng, 2, 12), int(rng, 1, 15)]; const s = R * R + z * z; const answer = (K * Q * z * 1e4) / s ** 1.5;
      return {
        given: { Q, R, z }, unit: '', answer,
        ask: T(`Cincin berjari-jari ${R} cm bermuatan ${Q} nC merata. Berapa medannya di sumbu, ${z} cm dari pusatnya (V/m)? ($k = 8.988\\cdot10^9$)`, `A ring of radius ${R} cm carries ${Q} nC evenly. What is the field on its axis, ${z} cm from the centre (V/m)? ($k = 8.988\\cdot10^9$)`),
        steps: [T('Komponen tegak lurus sumbu saling hapus.', 'The components across the axis cancel.'), `$E = \\frac{kQz}{(z^2+R^2)^{3/2}} = \\frac{8.988\\cdot${Q}\\cdot${f(z / 100)}}{(${f(s / 1e4)})^{3/2}} = ${f(answer)}\\ \\text{V/m}$`],
      };
    },
  },
  {
    id: 'kerja-segitiga', level: 'em-muatan', lesson: 'em-potensial', title: T('Menyusun tiga muatan', 'Assembling three charges'),
    make(rng) {
      const n = int(rng, 1, 4); const [p, q, s] = [nonzero(rng, 5), nonzero(rng, 5), nonzero(rng, 5)]; const answer = (K / n) * ((p * q) / 3 + (p * s) / 4 + (q * s) / 5) * 100; if (abs((p * q) / 3 + (p * s) / 4 + (q * s) / 5) < 0.2) return this.make(rng);
      return {
        given: { n, p, q, s }, unit: '', answer,
        ask: T(`Muatan ${p} µC ada di sudut siku-siku sebuah segitiga, ${q} µC sejauh ${3 * n} cm darinya di satu kaki, dan ${s} µC sejauh ${4 * n} cm di kaki lainnya. Berapa kerja untuk menyusunnya dari jauh (mJ)?`, `A ${p} µC charge sits at the right angle of a triangle, ${q} µC is ${3 * n} cm away along one leg and ${s} µC is ${4 * n} cm away along the other. What work assembles them from far apart (mJ)?`),
        steps: [T(`Sisi miringnya ${5 * n} cm. Tiga pasangan:`, `The long side is ${5 * n} cm. Three pairs:`), `$U = 8.988\\cdot10^{-3}\\left(\\frac{${p * q}}{${f(0.03 * n)}}+\\frac{${p * s}}{${f(0.04 * n)}}+\\frac{${q * s}}{${f(0.05 * n)}}\\right) = ${f(answer / 1000)}\\ \\text{J}$`],
      };
    },
  },
  {
    id: 'bola-merata', level: 'em-muatan', lesson: 'em-gauss', title: T('Di dalam atau di luar bola', 'Inside or outside a ball'),
    make(rng) {
      const [rho, R] = [int(rng, 1, 9), int(rng, 4, 12)]; const s = int(rng, 2, 18); if (s === R) return this.make(rng); const inside = s < R; const answer = ((rho * 1e4) / (3 * E0)) * (inside ? s : R ** 3 / s ** 2);
      return {
        given: { rho, R, s }, unit: '', answer,
        ask: T(`Bola berjari-jari ${R} cm bermuatan merata ${rho} µC/m³. Berapa medannya ${s} cm dari pusat (V/m)? ($\\varepsilon_0 = 8.854\\cdot10^{-12}$)`, `A ball of radius ${R} cm is uniformly charged at ${rho} µC/m³. What is the field ${s} cm from its centre (V/m)? ($\\varepsilon_0 = 8.854\\cdot10^{-12}$)`),
        steps: [inside ? T('Titiknya di dalam: hanya muatan di bawahnya yang dihitung.', 'The point is inside: only the charge below it counts.') : T('Titiknya di luar: seluruh muatannya seperti ada di pusat.', 'The point is outside: all the charge acts from the centre.'), inside ? `$E = \\frac{\\rho r}{3\\varepsilon_0} = \\frac{${rho}\\cdot10^{-6}\\cdot${s / 100}}{3\\varepsilon_0} = ${f(answer)}\\ \\text{V/m}$` : `$E = \\frac{\\rho R^3}{3\\varepsilon_0r^2} = \\frac{${rho}\\cdot10^{-6}\\cdot${R / 100}^3}{3\\varepsilon_0\\cdot${s / 100}^2} = ${f(answer)}\\ \\text{V/m}$`],
      };
    },
  },
  {
    id: 'bayangan-bola', level: 'em-bahan', lesson: 'em-konduktor', title: T('Muatan di dekat bola logam', 'A charge near a metal sphere'),
    make(rng) {
      const [q, R] = [int(rng, 5, 40), int(rng, 2, 9)]; const d = R + int(rng, 2, 12); const image = (q * R) / d; const b = (R * R) / d; const answer = (K * q * image * 10) / (d - b) ** 2;
      return {
        given: { q, R, d }, unit: '', answer,
        ask: T(`Muatan ${q} nC berjarak ${d} cm dari pusat bola logam yang dibumikan, berjari-jari ${R} cm. Berapa gaya tariknya (µN)?`, `A ${q} nC charge is ${d} cm from the centre of a grounded metal sphere of radius ${R} cm. How strong is the attraction (µN)?`),
        steps: [`$q' = -\\frac{qR}{d} = -${f(image)}\\ \\text{nC},\\quad b = \\frac{R^2}{d} = ${f(b)}\\ \\text{cm}$`, `$F = \\frac{k\\cdot${q}\\cdot${f(image)}\\cdot10^{-18}}{(${f((d - b) / 100)})^2} = ${f(answer * 1e-6)}\\ \\text{N}$`],
      };
    },
  },
  {
    id: 'kapasitor-lapis', level: 'em-bahan', lesson: 'em-kapasitor', title: T('Dua lapis dielektrik', 'Two layers of dielectric'),
    make(rng) {
      const [a, b] = [int(rng, 1, 9) / 10, int(rng, 1, 9) / 10]; const [k, l] = [int(rng, 2, 6), int(rng, 7, 25)]; const A = int(rng, 1, 20) * 10; const gap = a / k + b / l; const answer = (E0 * A) / 10 / gap;
      return {
        given: { a, b, k, l, A }, unit: '', answer,
        ask: T(`Pelat ${A} cm² dipisahkan lapisan ${a} mm dengan $\\kappa = ${k}$ dan lapisan ${b} mm dengan $\\kappa = ${l}$. Berapa kapasitansinya (pF)?`, `Plates of ${A} cm² are separated by a ${a} mm layer with $\\kappa = ${k}$ and a ${b} mm layer with $\\kappa = ${l}$. What is the capacitance (pF)?`),
        steps: [T('Dua kapasitor seri: tebal efektifnya dijumlahkan.', 'Two capacitors in series: the effective thicknesses add.'), `$\\frac{${a}}{${k}}+\\frac{${b}}{${l}} = ${f(gap)}\\ \\text{mm}$`, `$C = \\frac{\\varepsilon_0\\cdot${f(A / 1e4)}}{${f(gap / 1000)}} = ${f(answer)}\\ \\text{pF}$`],
      };
    },
  },
  {
    id: 'kerucut-terpotong', level: 'em-bahan', lesson: 'em-arus', title: T('Hambatan kerucut terpotong', 'Resistance of a truncated cone'),
    make(rng) {
      const [rho, a, more, L] = [int(rng, 1, 90), int(rng, 1, 5), int(rng, 1, 6), int(rng, 2, 30)]; const b = a + more; const answer = (rho * L) / (100 * PI * a * b);
      return {
        given: { rho, a, b, L }, unit: 'Ω', answer,
        ask: T(`Kerucut terpotong sepanjang ${L} cm dengan jari-jari ujung ${a} dan ${b} mm terbuat dari bahan $${rho}\\cdot10^{-6}$ Ωm. Berapa hambatannya dari ujung ke ujung (tiruskannya landai)?`, `A truncated cone ${L} cm long with end radii ${a} and ${b} mm is made of a material of $${rho}\\cdot10^{-6}$ Ωm. What is its resistance from end to end (the taper is gentle)?`),
        steps: [T('Jumlahkan cakram tipis secara seri.', 'Add thin discs in series.'), `$R = \\int_0^L\\frac{\\rho\\,dx}{\\pi r(x)^2} = \\frac{\\rho L}{\\pi ab} = \\frac{${rho}\\cdot10^{-6}\\cdot${L / 100}}{\\pi\\cdot${a}\\cdot${b}\\cdot10^{-6}} = ${f(answer)}\\ \\Omega$`],
      };
    },
  },
  {
    id: 'loop-persegi-panjang', level: 'em-magnet', lesson: 'em-biot', title: T('Pusat loop persegi panjang', 'The centre of a rectangular loop'),
    make(rng) {
      const [a, b, I] = [int(rng, 2, 20), int(rng, 2, 20), int(rng, 1, 15)]; const answer = (80 * I * sqrt(a * a + b * b)) / (a * b);
      return {
        given: { a, b, I }, unit: '', answer,
        ask: T(`Loop persegi panjang ${a} cm kali ${b} cm berarus ${I} A. Berapa medan di pusatnya (µT)?`, `A rectangular loop of ${a} cm by ${b} cm carries ${I} A. What is the field at its centre (µT)?`),
        steps: [T('Satu sisi sepanjang $a$ di jarak $\\frac b2$: $\\frac{\\mu_0I}{4\\pi(b/2)}\\cdot\\frac{2a}{\\sqrt{a^2+b^2}}$. Keempatnya searah.', 'One side of length $a$ at distance $\\frac b2$: $\\frac{\\mu_0I}{4\\pi(b/2)}\\cdot\\frac{2a}{\\sqrt{a^2+b^2}}$. All four point the same way.'), `$B = \\frac{2\\mu_0I\\sqrt{a^2+b^2}}{\\pi ab} = \\frac{8\\cdot10^{-7}\\cdot${I}\\cdot${f(sqrt(a * a + b * b) / 100)}}{${a / 100}\\cdot${b / 100}} = ${f(answer * 1e-6)}\\ \\text{T}$`],
      };
    },
  },
  {
    id: 'pipa-berarus', level: 'em-magnet', lesson: 'em-ampere', title: T('Di dalam dinding pipa', 'Inside the wall of a pipe'),
    make(rng) {
      const a = int(rng, 2, 12); const b = a + int(rng, 2, 12); const s = int(rng, a + 1, b - 1); const I = int(rng, 1, 60); const share = (s * s - a * a) / (b * b - a * a); const answer = (200 * I * share) / s;
      return {
        given: { a, b, s, I }, unit: '', answer,
        ask: T(`Pipa tembaga berjari-jari dalam ${a} mm dan luar ${b} mm membawa ${I} A merata di dindingnya. Berapa medan magnet ${s} mm dari sumbunya (µT)?`, `A copper pipe with inner radius ${a} mm and outer radius ${b} mm carries ${I} A evenly in its wall. What is the magnetic field ${s} mm from the axis (µT)?`),
        steps: [`$I_{\\text{in}} = ${I}\\cdot\\frac{${s}^2-${a}^2}{${b}^2-${a}^2} = ${f(I * share)}\\ \\text{A}$`, `$B = \\frac{\\mu_0I_{\\text{in}}}{2\\pi r} = \\frac{2\\cdot10^{-7}\\cdot${f(I * share)}}{${s / 1000}} = ${f(answer * 1e-6)}\\ \\text{T}$`],
      };
    },
  },
  {
    id: 'jejak-ion', level: 'em-magnet', lesson: 'em-gaya', title: T('Jari-jari lintasan ion', 'The path of an ion'),
    make(rng) {
      const [M, V, B] = [int(rng, 1, 60), int(rng, 1, 30) * 100, int(rng, 1, 20) / 20]; const p = sqrt(2 * M * 1.6605e-27 * V * 1.602e-19); const answer = (p / (1.602e-19 * B)) * 100;
      return {
        given: { M, V, B }, unit: '', answer,
        ask: T(`Ion bermuatan $+e$ bermassa ${M} u dipercepat dari diam oleh ${V} V, lalu masuk tegak lurus ke medan ${B} T. Berapa jari-jari lintasannya (cm)? ($1\\ \\text{u} = 1.6605\\cdot10^{-27}$ kg)`, `An ion of charge $+e$ and mass ${M} u is accelerated from rest by ${V} V and enters a ${B} T field at right angles. What is the radius of its path (cm)? ($1\\ \\text{u} = 1.6605\\cdot10^{-27}$ kg)`),
        steps: [`$p = \\sqrt{2meV} = ${f(p)}\\ \\text{kg m/s}$`, `$r = \\frac{p}{eB} = ${f(answer / 100)}\\ \\text{m}$`],
      };
    },
  },
  {
    id: 'batang-rel', level: 'em-maxwell', lesson: 'em-faraday', title: T('Batang yang melambat', 'A rod slowing down'),
    make(rng) {
      const [m, R, B, l, v] = [int(rng, 1, 10) / 20, int(rng, 1, 10) / 10, int(rng, 2, 10) / 10, int(rng, 2, 10) / 10, int(rng, 2, 12)]; const tau = (m * R) / (B * l) ** 2; const t = Number((tau * pick(rng, [0.5, 1, 1.5, 2])).toPrecision(2)); const answer = v * exp(-t / tau);
      return {
        given: { m, R, B, l, v, t }, unit: 'm/s', answer,
        ask: T(`Batang ${m} kg meluncur tanpa gesekan di rel berjarak ${l} m yang ditutup ${R} Ω, di medan ${B} T yang tegak lurus. Laju awalnya ${v} m/s. Berapa lajunya setelah ${t} s?`, `A ${m} kg rod slides without friction on rails ${l} m apart closed by ${R} Ω, in a perpendicular ${B} T field. It starts at ${v} m/s. How fast is it after ${t} s?`),
        steps: [`$m\\dot v = -\\frac{B^2\\ell^2}{R}v \\Rightarrow T = \\frac{mR}{B^2\\ell^2} = ${f(tau)}\\ \\text{s}$`, `$v = ${v}e^{-${t}/${f(tau)}} = ${f(answer)}\\ \\text{m/s}$`],
      };
    },
  },
  {
    id: 'toroida-persegi', level: 'em-maxwell', lesson: 'em-induktansi', title: T('Induktansi toroida', 'Inductance of a toroid'),
    make(rng) {
      const [N, a, h] = [int(rng, 2, 20) * 50, int(rng, 1, 8), int(rng, 1, 6)]; const b = a + int(rng, 1, 6); const answer = 0.002 * N * N * h * log(b / a);
      return {
        given: { N, a, b, h }, unit: '', answer,
        ask: T(`Toroida udara ${N} lilitan berpenampang persegi panjang: jari-jari dalam ${a} cm, luar ${b} cm, tinggi ${h} cm. Berapa induktansinya (µH)?`, `An air-core toroid of ${N} turns has a rectangular cross-section: inner radius ${a} cm, outer ${b} cm, height ${h} cm. What is its inductance (µH)?`),
        steps: [`$\\Phi_1 = \\int_a^b\\frac{\\mu_0NI}{2\\pi r}h\\,dr = \\frac{\\mu_0NIh}{2\\pi}\\ln\\frac{${b}}{${a}}$`, `$L = \\frac{N\\Phi_1}{I} = 2\\cdot10^{-7}\\cdot${N}^2\\cdot${h / 100}\\cdot${f(log(b / a))} = ${f(answer * 1e-6)}\\ \\text{H}$`],
      };
    },
  },
  {
    id: 'celah-berubah', level: 'em-maxwell', lesson: 'em-maxwell', title: T('Medan magnet di celah', 'The magnetic field in a gap'),
    make(rng) {
      const [R, I] = [int(rng, 3, 12), int(rng, 1, 40) / 10]; const s = int(rng, 1, 2 * R); if (s === R) return this.make(rng); const inside = s < R; const answer = 20 * I * (inside ? s / (R * R) : 1 / s);
      return {
        given: { R, I, s }, unit: '', answer,
        ask: T(`Kapasitor berpelat lingkaran berjari-jari ${R} cm sedang diisi ${I} A. Berapa medan magnet di bidang tengah celahnya, ${s} cm dari sumbu (µT)? Abaikan medan yang menonjol di tepi.`, `A capacitor with circular plates of radius ${R} cm is being charged at ${I} A. What is the magnetic field in the middle plane of the gap, ${s} cm from the axis (µT)? Neglect the fringing field.`),
        steps: [inside ? T(`Arus perpindahan yang terlingkupi: $${I}\\cdot\\frac{${s}^2}{${R}^2} = ${f((I * s * s) / (R * R))}$ A.`, `The displacement current inside: $${I}\\cdot\\frac{${s}^2}{${R}^2} = ${f((I * s * s) / (R * R))}$ A.`) : T(`Seluruh arus perpindahan, ${I} A, terlingkupi.`, `The whole displacement current, ${I} A, is inside.`), `$B = \\frac{\\mu_0I_{\\text{in}}}{2\\pi r} = ${f(answer * 1e-6)}\\ \\text{T}$`],
      };
    },
  },
  {
    id: 'pemancar-jauh', level: 'em-maxwell', lesson: 'em-gelombang', title: T('Medan dari pemancar', 'The field of a transmitter'),
    make(rng) {
      const [P, s] = [pick(rng, [0.1, 0.5, 1, 5, 20, 100, 1000]), int(rng, 2, 90) * 10]; const S = P / (4 * PI * s * s); const answer = sqrt(2 * 376.73 * S) * 1000;
      return {
        given: { P, s }, unit: '', answer,
        ask: T(`Pemancar ${P} W memancar merata ke segala arah. Berapa amplitudo medan listriknya ${s} m dari sana (mV/m)? ($\\mu_0c = 376.73$ Ω)`, `A ${P} W transmitter radiates evenly in all directions. What is the amplitude of its electric field ${s} m away (mV/m)? ($\\mu_0c = 376.73$ Ω)`),
        steps: [`$\\bar S = \\frac{${P}}{4\\pi\\cdot${s}^2} = ${f(S)}\\ \\text{W/m}^2$`, `$E_0 = \\sqrt{2\\mu_0c\\bar S} = ${f(answer / 1000)}\\ \\text{V/m}$`],
      };
    },
  },
  {
    id: 'orde-kisi', level: 'em-maxwell', lesson: 'em-interferensi', title: T('Sudut sebuah orde', 'The angle of an order'),
    make(rng) {
      const [n, lam, m] = [int(rng, 2, 12) * 50, int(rng, 40, 70) * 10, int(rng, 1, 4)]; const s = (m * lam * n) / 1e6; if (s > 0.95) return this.make(rng); const answer = (asin(s) * 180) / PI;
      return {
        given: { n, lam, m }, unit: '°', answer,
        ask: T(`Cahaya ${lam} nm jatuh tegak lurus di kisi ${n} garis per mm. Di sudut berapa puncak orde ke-${m}?`, `Light of ${lam} nm falls head on onto a grating of ${n} lines per mm. At what angle is the peak of order ${m}?`),
        steps: [`$d = \\frac{1}{${n}}\\ \\text{mm} = ${f(1e6 / n)}\\ \\text{nm}$`, `$\\sin\\theta = \\frac{${m}\\cdot${lam}}{${f(1e6 / n)}} = ${f(s)} \\Rightarrow \\theta = ${f(answer)}°$`],
      };
    },
  },
];
