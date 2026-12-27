// Practice problems with random numbers for the electromagnetics lessons, one per lesson; format in ../signals/problems.js.
// tests/electrodynamics.test.js works out every answer another way.
const { PI, cos, cosh, floor, hypot, log10, sin, sqrt } = Math;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => { const [m, e] = Number(x.toPrecision(d)).toString().split('e'); return e ? `${m}\\cdot10^{${Number(e)}}` : m; };
const T = (id, en = id) => ({ id, en });
const D = PI / 180; const C = 2.998e8; const E0 = 8.854e-12; const U0 = 4e-7 * PI; const N0 = 376.7;

export const EG_PROBLEMS = [
  {
    id: 'silinder-bermuatan', level: 'eg-medan', lesson: 'eg-maxwell', title: T('Muatan yang menumpuk ke tepi', 'Charge crowded towards the edge'),
    make(rng) {
      const [n, a, rho, k] = [int(rng, 1, 4), int(rng, 1, 9), int(rng, 10, 90), pick(rng, [2.2, 2.5, 3, 4, 6])]; const answer = (rho * 1e-6 * a * 0.01) / ((n + 2) * k * E0) / 1000;
      return {
        given: { n, a, rho, k }, unit: '', answer,
        ask: T(`Silinder panjang berjari-jari ${a} cm, $\\varepsilon_r = ${k}$, bermuatan bebas $\\rho_f = \\rho_0\\left(\\frac ra\\right)^{${n}}$ dengan $\\rho_0 = ${rho}$ µC/m³. Berapa $E$ di dalam, tepat di permukaannya (kV/m)?`, `A long cylinder of radius ${a} cm with $\\varepsilon_r = ${k}$ holds free charge $\\rho_f = \\rho_0\\left(\\frac ra\\right)^{${n}}$, $\\rho_0 = ${rho}$ µC/m³. What is $E$ inside, right at its surface (kV/m)?`),
        steps: [`$2\\pi aD = \\int_0^a\\rho_0\\left(\\frac ra\\right)^{${n}}2\\pi r\\,dr = \\frac{2\\pi\\rho_0a^2}{${n + 2}}$`, `$E = \\frac{\\rho_0a}{${n + 2}\\,\\varepsilon_r\\varepsilon_0} = ${f(answer)}\\ \\text{kV/m}$`],
      };
    },
  },
  {
    id: 'muatan-antar-lapis', level: 'eg-medan', lesson: 'eg-batas', title: T('Muatan di antara dua isolator', 'Charge between two insulators'),
    make(rng) {
      const [d1, d2, k1, k2, V] = [int(rng, 1, 5), int(rng, 1, 5), int(rng, 2, 9), int(rng, 2, 9), int(rng, 2, 20) * 50]; let [s1, s2] = [int(rng, 1, 9), int(rng, 1, 9)];
      if (k1 * s2 === k2 * s1) s2 += 1;
      const J = V / (d1 / s1 + d2 / s2); const answer = E0 * 1e3 * J * (k2 / s2 - k1 / s1) * 1e6;
      return {
        given: { d1, d2, k1, k2, s1, s2, V }, unit: '', answer,
        ask: T(`Dua lapis isolator di antara pelat: ${d1} mm ($\\varepsilon_r = ${k1}$, $\\sigma = ${s1}\\cdot10^{-13}$ S/m) lalu ${d2} mm ($\\varepsilon_r = ${k2}$, $\\sigma = ${s2}\\cdot10^{-13}$ S/m). ${V} V sudah lama terpasang, positif di sisi lapis pertama. Berapa muatan bebas per luas di batasnya (µC/m², dengan tanda)?`, `Two insulating layers between plates: ${d1} mm ($\\varepsilon_r = ${k1}$, $\\sigma = ${s1}\\cdot10^{-13}$ S/m), then ${d2} mm ($\\varepsilon_r = ${k2}$, $\\sigma = ${s2}\\cdot10^{-13}$ S/m). ${V} V has been applied for a long time, positive on the side of the first layer. What is the free charge per area at the boundary (µC/m², with sign)?`),
        steps: [T('Setelah lama, arusnya sama di kedua lapis: $E_1d_1 + E_2d_2 = V$ dengan $E = \\frac J\\sigma$.', 'In the end the current is the same in both layers: $E_1d_1 + E_2d_2 = V$ with $E = \\frac J\\sigma$.'), `$E_1 = ${f(J / s1)}$ V/mm, $E_2 = ${f(J / s2)}$ V/mm`, `$\\sigma_f = \\varepsilon_2E_2 - \\varepsilon_1E_1 = ${f(answer)}\\ \\text{µC/m}^2$`],
      };
    },
  },
  {
    id: 'sumbu-elips', level: 'eg-medan', lesson: 'eg-bidang', title: T('Sumbu elips polarisasi', 'The axis of the polarisation ellipse'),
    make(rng) {
      const [a, b, p] = [int(rng, 2, 12), int(rng, 1, 12), int(rng, 2, 16) * 10]; const root = sqrt(a ** 4 + b ** 4 + 2 * a * a * b * b * cos(2 * p * D)); const answer = sqrt((a * a + b * b + root) / 2);
      return {
        given: { a, b, p }, unit: '', answer,
        ask: T(`$E_x = ${a}\\cos\\omega t$, $E_y = ${b}\\cos(\\omega t + ${p}°)$ (V/m). Berapa medan terbesar yang dicapai sepanjang satu periode (V/m)?`, `$E_x = ${a}\\cos\\omega t$, $E_y = ${b}\\cos(\\omega t + ${p}°)$ (V/m). What is the greatest field reached during a period (V/m)?`),
        steps: [T('$|\\vec E|^2$ adalah tetapan ditambah satu getaran di $2\\omega$, jadi puncaknya setengah jumlah ditambah setengah amplitudo getaran itu.', '$|\\vec E|^2$ is a constant plus one oscillation at $2\\omega$, so its peak is half the sum plus half the size of that oscillation.'), `$E_{max}^2 = \\frac12\\left(a^2 + b^2 + \\sqrt{a^4 + b^4 + 2a^2b^2\\cos2\\varphi}\\right) = ${f(answer * answer)}$`, `$E_{max} = ${f(answer)}\\ \\text{V/m}$`],
      };
    },
  },
  {
    id: 'reaktansi-energi', level: 'eg-medan', lesson: 'eg-poynting', title: T('Reaktansi dari energi medan', 'Reactance from the field energy'),
    make(rng) {
      const [I, F, m] = [int(rng, 1, 20) * 10, int(rng, 1, 50) * 10, int(rng, 1, 60)]; let e = int(rng, 1, 60); if (e === m) e += 5;
      const answer = (4 * 2 * PI * F * 1e6 * (m - e) * 1e-9) / (I / 1000) ** 2;
      return {
        given: { I, F, m, e }, unit: 'Ω', answer,
        ask: T(`Komponen dialiri ${I} mA (puncak) di ${F} MHz. Energi rata-rata medannya: magnet ${m} nJ, listrik ${e} nJ. Berapa reaktansinya (dengan tanda)?`, `A component carries ${I} mA (peak) at ${F} MHz. Its average field energies are ${m} nJ magnetic and ${e} nJ electric. What is its reactance (with sign)?`),
        steps: [`$\\frac12|I|^2jX = 2j\\omega(W_m - W_e)$`, `$X = \\frac{4\\omega(W_m-W_e)}{|I|^2} = ${f(answer)}\\ \\Omega$`],
      };
    },
  },
  {
    id: 'elektromagnet-angkat', level: 'eg-medan', lesson: 'eg-gaya', title: T('Gaya angkat elektromagnet', 'The lift of an electromagnet'),
    make(rng) {
      const [N, I, g, A, l] = [int(rng, 2, 12) * 50, int(rng, 2, 15) / 10, int(rng, 3, 15) / 10, int(rng, 2, 12), int(rng, 10, 40)]; const mu = pick(rng, [500, 1000, 2000]); const path = 2 * g * 1e-3 + (l * 0.01) / mu; const B = (U0 * N * I) / path; const answer = (B * B * A * 1e-4) / U0;
      return {
        given: { N, I, g, A, l, mu }, unit: '', answer,
        ask: T(`Elektromagnet U: ${N} lilitan, ${I} A, jalur besinya ${l} cm dengan $\\mu_r = ${mu}$, tiap kutub ${A} cm². Batang besinya berjarak ${g} mm dari kedua kutub. Berapa gaya tariknya (N)?`, `A U-shaped electromagnet: ${N} turns, ${I} A, an iron path of ${l} cm with $\\mu_r = ${mu}$, each pole ${A} cm². The iron bar is ${g} mm from both poles. What is the pull (N)?`),
        steps: [`$NI = \\frac{B}{\\mu_0}\\left(2g + \\frac{\\ell}{\\mu_r}\\right)$, $B = ${f(B)}$ T`, T('Dua kutub, masing-masing $\\frac{B^2A}{2\\mu_0}$.', 'Two poles, $\\frac{B^2A}{2\\mu_0}$ each.'), `$F = \\frac{B^2A}{\\mu_0} = ${f(answer)}\\ \\text{N}$`],
      };
    },
  },
  {
    id: 'pusat-kotak', level: 'eg-medan', lesson: 'eg-laplace', title: T('Tegangan di pusat kotak', 'The voltage at the centre of a box'),
    make(rng) {
      const [a, b, V] = [int(rng, 4, 12), int(rng, 4, 12), int(rng, 2, 30) * 10]; const term = (n) => ((4 * V) / (n * PI)) * (((n - 1) / 2) % 2 ? -1 : 1) / (2 * cosh((n * PI * b) / (2 * a))); let answer = 0; for (let n = 1; n < 60; n += 2) answer += term(n);
      return {
        given: { a, b, V }, unit: 'V', answer,
        ask: T(`Kotak panjang berpenampang lebar ${a} cm dan tinggi ${b} cm. Tutupnya ${V} V, tiga sisi lain 0 V. Berapa tegangan di tengah-tengahnya?`, `A long box with a cross-section ${a} cm wide and ${b} cm high. Its lid is at ${V} V, the other three sides at 0 V. What is the voltage at its centre?`),
        steps: [`$\\phi = \\sum_{n = 1, 3, 5, \\dots}\\frac{4V}{n\\pi}\\sin\\frac{n\\pi}{2}\\cdot\\frac{1}{2\\cosh(n\\pi b/2a)}$`, `$n = 1$: ${f(term(1))}, $n = 3$: ${f(term(3))}, $n = 5$: ${f(term(5))}`, `$\\phi = ${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'perisai-logam', level: 'eg-gelombang', lesson: 'eg-rugi', title: T('Perisai logam', 'A metal shield'),
    make(rng) {
      const [name, s] = pick(rng, [[T('tembaga', 'copper'), 5.8], [T('aluminium', 'aluminium'), 3.77], [T('kuningan', 'brass'), 1.5]]); const F = pick(rng, [1, 2, 3, 5, 10, 20, 30]); const d = sqrt(2 / (2 * PI * F * 1e6 * U0 * s * 1e7)); const t = Math.ceil(((2 + rng() * 6) * d * 1e6) / 5) * 5;
      const loss = 20 * log10(Math.E) * (t * 1e-6) / d; const wave = Math.SQRT2 / (s * 1e7 * d); const mirror = 20 * log10(N0 / (4 * wave)); const answer = loss + mirror;
      return {
        given: { s, F, t }, unit: 'dB', answer,
        ask: { id: `Lembar ${name.id} ($\\sigma = ${s}\\cdot10^7$ S/m) setebal ${t} µm menghadang gelombang ${F} MHz dari jauh. Berapa pelemahan totalnya?`, en: `A sheet of ${name.en} ($\\sigma = ${s}\\cdot10^7$ S/m), ${t} µm thick, meets a distant ${F} MHz wave. What is the total attenuation?` },
        steps: [`$\\delta = \\sqrt{\\frac{2}{\\omega\\mu_0\\sigma}} = ${f(d * 1e6)}$ µm, $|\\eta| = \\frac{\\sqrt2}{\\sigma\\delta} = ${f(wave)}\\ \\Omega$`, { id: `Serapan: $8.686\\frac t\\delta = ${f(loss)}$ dB. Pantulan: $20\\log\\frac{\\eta_0}{4|\\eta|} = ${f(mirror)}$ dB.`, en: `Absorption: $8.686\\frac t\\delta = ${f(loss)}$ dB. Reflection: $20\\log\\frac{\\eta_0}{4|\\eta|} = ${f(mirror)}$ dB.` }, `$${f(answer)}\\ \\text{dB}$`],
      };
    },
  },
  {
    id: 'pantulan-miring', level: 'eg-gelombang', lesson: 'eg-fresnel', title: T('Pantulan cahaya matahari', 'Reflected sunlight'),
    make(rng) {
      const [n, q] = [int(rng, 13, 30) / 10, int(rng, 2, 16) * 5]; const [c, k] = [cos(q * D), sqrt(1 - (sin(q * D) / n) ** 2)]; const [rs, rp] = [(c - n * k) / (c + n * k), (n * c - k) / (n * c + k)]; const answer = 50 * (rs * rs + rp * rp);
      return {
        given: { n, q }, unit: '%', answer,
        ask: T(`Cahaya tak terpolarisasi datang dari udara ke bahan berindeks ${n} pada ${q}° dari garis normal. Berapa persen dayanya memantul?`, `Unpolarised light arrives from air on a material of index ${n} at ${q}° from the normal. What percentage of its power reflects?`),
        steps: [`$\\cos\\theta_2 = \\sqrt{1 - \\frac{\\sin^2\\theta_1}{n^2}} = ${f(k)}$`, `$r_s = ${f(rs)}$, $r_p = ${f(rp)}$`, `$R = \\frac{r_s^2 + r_p^2}{2} = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'pantulan-kedua', level: 'eg-saluran', lesson: 'eg-tl-waktu', title: T('Setelah pantulan kedua', 'After the second reflection'),
    make(rng) {
      const [V, Rs, Z, RL, t] = [int(rng, 10, 50) / 10, int(rng, 5, 150), pick(rng, [50, 60, 75, 100]), int(rng, 1, 60) * 10, int(rng, 5, 30) / 10]; const v = (V * Z) / (Rs + Z); const [gl, gs] = [(RL - Z) / (RL + Z), (Rs - Z) / (Rs + Z)]; const answer = v * (1 + gl) * (1 + gl * gs);
      return {
        given: { V, Rs, Z, RL, t }, unit: 'V', answer,
        ask: T(`Sumber ${V} V dengan $R_s = ${Rs}$ Ω menyala di $t = 0$ ke saluran ${Z} Ω yang butuh ${t} ns sekali jalan, dengan beban ${RL} Ω. Berapa tegangan beban di $t = ${f(4 * t)}$ ns?`, `A ${V} V source with $R_s = ${Rs}$ Ω switches on at $t = 0$ into a ${Z} Ω line with a one-way delay of ${t} ns and a ${RL} Ω load. What is the load voltage at $t = ${f(4 * t)}$ ns?`),
        steps: [`$V_1 = ${f(v)}$ V, $\\Gamma_L = ${f(gl)}$, $\\Gamma_s = ${f(gs)}$`, { id: 'Sampai $4T$, beban sudah menerima dua gelombang: di $T$ dan di $3T$.', en: 'By $4T$ the load has received two waves: at $T$ and at $3T$.' }, `$V_L = V_1(1+\\Gamma_L)(1+\\Gamma_L\\Gamma_s) = ${f(answer)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'impedansi-masuk', level: 'eg-saluran', lesson: 'eg-tl-frekuensi', title: T('Impedansi lewat kabel', 'Impedance through a cable'),
    make(rng) {
      const [Z, l] = [pick(rng, [50, 75, 100]), int(rng, 2, 48) / 100]; const R = int(rng, 1, 30) * 10; const X = int(rng, -20, 20) * 10; const s = sin(2 * PI * l); const c = cos(2 * PI * l);
      const answer = Z * hypot(R * c, X * c + Z * s) / hypot(Z * c - X * s, R * s);
      return {
        given: { Z, l, R, X }, unit: 'Ω', answer,
        ask: T(`Beban $${R} ${X < 0 ? '-' : '+'} j${Math.abs(X)}$ Ω dilihat lewat saluran ${Z} Ω sepanjang $${l}\\lambda$. Berapa besar $|Z_{in}|$?`, `A load of $${R} ${X < 0 ? '-' : '+'} j${Math.abs(X)}$ Ω is seen through $${l}\\lambda$ of ${Z} Ω line. What is $|Z_{in}|$?`),
        steps: [`$Z_{in} = Z_0\\frac{Z_L\\cos\\beta\\ell + jZ_0\\sin\\beta\\ell}{Z_0\\cos\\beta\\ell + jZ_L\\sin\\beta\\ell}$, $\\beta\\ell = ${f(360 * l)}°$`, `$|Z_{in}| = ${Z}\\cdot\\frac{${f(hypot(R * c, X * c + Z * s))}}{${f(hypot(Z * c - X * s, R * s))}} = ${f(answer)}\\ \\Omega$`],
      };
    },
  },
  {
    id: 'q-dari-pantulan', level: 'eg-saluran', lesson: 'eg-resonator', title: T('Q dari kurva pantulan', 'Q from the reflection curve'),
    make(rng) {
      const [F, w, r] = [int(rng, 1, 20), int(rng, 2, 40) / 10, int(rng, 1, 8) / 10]; const over = pick(rng, [true, false]); const QL = (F * 1000) / w; const b = over ? (1 + r) / (1 - r) : (1 - r) / (1 + r); const answer = QL * (1 + b); const pc = f(100 * r * r);
      return {
        given: { F, w, r, over }, unit: '', answer,
        ask: { id: `Resonator ${F} GHz memantulkan ${pc}% daya saat resonansi, dan lebar setengah daya energinya ${w} MHz. Koplingnya ${over ? 'berlebih' : 'kurang'} ($\\beta ${over ? '>' : '<'} 1$). Berapa $Q_0$?`, en: `A ${F} GHz resonator reflects ${pc}% of the power at resonance, and the half-power width of its energy is ${w} MHz. It is ${over ? 'over' : 'under'}-coupled ($\\beta ${over ? '>' : '<'} 1$). What is $Q_0$?` },
        steps: [`$Q_L = \\frac{f_0}{\\Delta f} = ${f(QL)}$`, `$\\Gamma = \\frac{\\beta-1}{\\beta+1} = ${over ? '' : '-'}${r}$, $\\beta = ${f(b)}$`, `$\\frac{1}{Q_L} = \\frac{1+\\beta}{Q_0}$: $Q_0 = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'pulsa-di-pandu', level: 'eg-saluran', lesson: 'eg-pandu', title: T('Pulsa lewat pandu gelombang', 'A pulse through a waveguide'),
    make(rng) {
      const [a, L] = [int(rng, 10, 60), int(rng, 1, 30)]; const fc = C / (2 * a * 1e-3) / 1e9; const F = Math.ceil(fc * (1.1 + 0.8 * rng()) * 10) / 10; const v = sqrt(1 - (fc / F) ** 2); const answer = (L / (C * v)) * 1e9;
      return {
        given: { a, L, F }, unit: '', answer,
        ask: T(`Pandu gelombang berongga selebar ${a} mm (mode TE₁₀) sepanjang ${L} m. Berapa lama pulsa di ${F} GHz melewatinya (ns)?`, `A hollow waveguide ${a} mm wide (TE₁₀ mode) is ${L} m long. How long does a pulse at ${F} GHz take to pass through (ns)?`),
        steps: [`$f_c = \\frac{c}{2a} = ${f(fc)}$ GHz`, `$v_g = c\\sqrt{1 - \\frac{f_c^2}{f^2}} = ${f(v)}c$`, `$t = \\frac{L}{v_g} = ${f(answer)}\\ \\text{ns}$`],
      };
    },
  },
  {
    id: 'q-kubus', level: 'eg-saluran', lesson: 'eg-rongga', title: T('Q sebuah kubus logam', 'The Q of a metal cube'),
    make(rng) {
      const [name, s] = pick(rng, [[T('tembaga', 'copper'), 5.8], [T('perak', 'silver'), 6.2], [T('aluminium', 'aluminium'), 3.77], [T('kuningan', 'brass'), 1.5]]); const a = int(rng, 10, 90); const F = C / (Math.SQRT2 * a * 1e-3); const Rs = sqrt((PI * F * U0) / (s * 1e7)); const answer = ((Math.SQRT2 * PI) / 6) * (N0 / Rs);
      return {
        given: { a, s }, unit: '', answer,
        ask: { id: `Rongga kubus dari ${name.id} ($\\sigma = ${s}\\cdot10^7$ S/m) bersisi ${a} mm, mode TE₁₀₁. Berapa Q-nya?`, en: `A cubic cavity of ${name.en} ($\\sigma = ${s}\\cdot10^7$ S/m) with ${a} mm sides, TE₁₀₁ mode. What is its Q?` },
        steps: [`$f = \\frac{c}{\\sqrt2a} = ${f(F / 1e9)}$ GHz`, `$R_s = \\sqrt{\\frac{\\pi f\\mu_0}{\\sigma}} = ${f(Rs)}\\ \\Omega$`, `$Q = 0.740\\frac{\\eta_0}{R_s} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'efisiensi-antena-pendek', level: 'eg-antena', lesson: 'eg-dipol', title: T('Efisiensi antena pendek', 'The efficiency of a short antenna'),
    make(rng) {
      const [l, F, R] = [int(rng, 5, 60), int(rng, 5, 40), int(rng, 1, 20) / 10]; const lam = C / (F * 1e6); const Rr = 80 * PI * PI * ((l * 0.01) / lam) ** 2; const answer = (100 * Rr) / (Rr + R);
      return {
        given: { l, F, R }, unit: '%', answer,
        ask: T(`Dipol Hertz sepanjang ${l} cm dipakai di ${F} MHz. Rugi kawatnya setara ${R} Ω. Berapa persen daya yang benar-benar dipancarkan?`, `A Hertzian dipole ${l} cm long is used at ${F} MHz. Its wire loss equals ${R} Ω. What percentage of the power is really radiated?`),
        steps: [`$\\lambda = ${f(lam)}$ m`, `$R_r = 80\\pi^2\\left(\\frac\\ell\\lambda\\right)^2 = ${f(Rr)}\\ \\Omega$`, `$\\frac{R_r}{R_r + ${R}} = ${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'anggaran-radio', level: 'eg-antena', lesson: 'eg-antena', title: T('Daya di ujung link radio', 'Power at the end of a radio link'),
    make(rng) {
      const [P, a, b, r, F] = [int(rng, 1, 50), int(rng, 2, 40), int(rng, 2, 40), int(rng, 1, 90), int(rng, 1, 30)]; const loss = 20 * log10((4 * PI * r * 1000 * F * 1e9) / C); const p = 10 * log10(P * 1000); const answer = p + a + b - loss;
      return {
        given: { P, a, b, r, F }, unit: '', answer,
        ask: T(`Pemancar ${P} W di ${F} GHz dengan antena ${a} dBi, penerima ${r} km jauhnya dengan antena ${b} dBi. Berapa daya terimanya (dBm)?`, `A ${P} W transmitter at ${F} GHz with a ${a} dBi antenna, a receiver ${r} km away with a ${b} dBi antenna. What is the received power (dBm)?`),
        steps: [`$P_t = ${f(p)}$ dBm`, `$20\\log\\frac{4\\pi r}{\\lambda} = ${f(loss)}$ dB`, `$${f(p)} + ${a} + ${b} - ${f(loss)} = ${f(answer)}\\ \\text{dBm}$`],
      };
    },
  },
  {
    id: 'piringan-kasar', level: 'eg-antena', lesson: 'eg-difraksi', title: T('Piringan yang nggak rata', 'A dish that is not smooth'),
    make(rng) {
      const [d, F] = [int(rng, 1, 30), int(rng, 2, 40)]; const lam = C / (F * 1e9); const e = Math.max(0.05, Number(((lam * 1000) / int(rng, 18, 60)).toPrecision(2))); const flat = 20 * log10((PI * d) / lam); const drop = 10 * log10(Math.E) * ((4 * PI * e * 1e-3) / lam) ** 2; const answer = flat - drop;
      return {
        given: { d, F, e }, unit: 'dB', answer,
        ask: T(`Piringan ${d} m yang diterangi merata dipakai di ${F} GHz. Permukaannya meleset ${e} mm (rms). Berapa penguatannya?`, `A uniformly lit ${d} m dish is used at ${F} GHz. Its surface is off by ${e} mm (rms). What is its gain?`),
        steps: [`$\\left(\\frac{\\pi D}{\\lambda}\\right)^2 = ${f(flat)}$ dB`, `Ruze: $10\\log e^{-(4\\pi\\epsilon/\\lambda)^2} = -${f(drop)}$ dB`, `$${f(answer)}\\ \\text{dB}$`],
      };
    },
  },
  {
    id: 'mode-lembaran', level: 'eg-antena', lesson: 'eg-serat', title: T('Berapa mode?', 'How many modes?'),
    make(rng) {
      const [n1, n2, lam] = [int(rng, 18, 35) / 10, 1.44, pick(rng, [850, 1310, 1550])]; const k = (2 * sqrt(n1 * n1 - n2 * n2)) / lam; let d = int(rng, 4, 90) * 50; let v = k * d; while (v - floor(v) < 0.03 || v - floor(v) > 0.97) { d += 10; v = k * d; }
      const answer = 1 + floor(v);
      return {
        given: { n1, n2, lam, d }, unit: '', answer, tol: 0,
        ask: T(`Lembaran setebal ${d} nm berindeks ${n1} di dalam kaca (${n2}), cahaya ${lam} nm. Ada berapa mode TE?`, `A slab ${d} nm thick with index ${n1} inside glass (${n2}), light of ${lam} nm. How many TE modes are there?`),
        steps: [`$V = \\frac{\\pi d}{\\lambda_0}\\sqrt{n_1^2 - n_2^2} = ${f((v * PI) / 2)}$`, `$1 + \\left\\lfloor\\frac{2V}{\\pi}\\right\\rfloor = 1 + \\lfloor${f(v)}\\rfloor = ${answer}$`],
      };
    },
  },
];
