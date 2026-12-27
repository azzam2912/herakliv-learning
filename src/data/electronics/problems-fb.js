// Practice problems of the chip fabrication lessons, one per lesson; format in ../signals/problems.js.
// tests/fab.js works out every answer another way. k = 8.6173e-5 eV/K; boron D = 1.0·exp(−3.5 eV/kT) cm²/s.
const { PI, exp, log, sqrt } = Math;
const KB = 8.617333e-5;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
/** A number as LaTeX, in powers of ten when it is far from 1. */
const s = (x, d = 3) => { const e = Math.floor(Math.log10(x)); return e > 3 || e < -2 ? `${f(x / 10 ** e, d)}\\cdot10^{${e}}` : f(x, d); };

export const FAB_PROBLEMS = [
  {
    id: 'fb-hasil-gerombol', level: 'fb-panas', lesson: 'fb-alur', title: T('Hasil kalau cacatnya menggerombol', 'Yield when defects cluster'),
    make(rng) {
      const A = int(rng, 5, 80) / 10; const D = int(rng, 5, 30) / 100; const a = pick(rng, [1, 1.5, 2, 3, 4]); const answer = 100 * (1 + (A * D) / a) ** -a;
      return {
        given: { A, D, a }, unit: '%', answer,
        ask: T(`Chip ${A} cm², rata-rata ${D} cacat per cm², menggerombol dengan $\\alpha=${a}$. Berapa hasil produksinya?`, `A chip of ${A} cm², ${D} defects per cm² on average, clustered with $\\alpha=${a}$. What is the yield?`),
        steps: [`$AD=${f(A * D)}$`, `$\\left(1+\\frac{${f(A * D)}}{${a}}\\right)^{-${a}}=${f(answer / 100)}$`, T(`Kalau acak: $e^{-${f(A * D)}}=${f(exp(-A * D))}$`, `If random: $e^{-${f(A * D)}}=${f(exp(-A * D))}$`)],
      };
    },
  },
  {
    id: 'fb-lama-oksidasi', level: 'fb-panas', lesson: 'fb-oksida', title: T('Berapa lama di tungku?', 'How long in the furnace?'),
    make(rng) {
      const wet = rng() < 0.5; const [A, B, t0] = wet ? [0.226, 0.287, 0] : [0.165, 0.0117, 0.37]; const x0 = wet ? int(rng, 5, 30) * 10 : int(rng, 4, 8) * 10; const x1 = x0 + (wet ? int(rng, 5, 50) * 10 : int(rng, 1, 8) * 10); const g = (x) => (x / 1e3) ** 2 + (A * x) / 1e3; const answer = (60 * (g(x1) - g(x0))) / B;
      return {
        given: { A, B, x0, x1, t0 }, unit: '', answer,
        ask: T(`Oksida ${x0} nm ditebalkan jadi ${x1} nm dengan oksidasi ${wet ? 'uap' : 'kering'} 1000 °C ($A=${A}$ µm, $B=${B}$ µm²/jam). Berapa **menit**?`, `A ${x0} nm oxide is thickened to ${x1} nm by ${wet ? 'steam' : 'dry'} oxidation at 1000 °C ($A=${A}$ µm, $B=${B}$ µm²/h). How many **minutes**?`),
        steps: [`$x_1^2+Ax_1=${f(g(x1))}\\ \\text{µm}^2,\\quad x_0^2+Ax_0=${f(g(x0))}\\ \\text{µm}^2$`, T(`$t=\\frac{${f(g(x1))}-${f(g(x0))}}{${B}}=${f(answer / 60)}$ jam`, `$t=\\frac{${f(g(x1))}-${f(g(x0))}}{${B}}=${f(answer / 60)}$ h`), T(`$=${f(answer)}$ menit`, `$=${f(answer)}$ minutes`)],
      };
    },
  },
  {
    id: 'fb-dalam-sambungan', level: 'fb-panas', lesson: 'fb-difusi', title: T('Seberapa dalam sambungannya?', 'How deep is the junction?'),
    make(rng) {
      const C = int(rng, 20, 24) * 50; const t = int(rng, 2, 24) * 10; const Q = int(rng, 5, 80) / 10; const N = pick(rng, [1, 2, 5, 10]); const D = exp(-3.5 / (KB * (C + 273.15))); const d = D * t * 60; const top = (Q * 1e14) / sqrt(PI * d); const answer = 2e4 * sqrt(d * log(top / (N * 1e15)));
      return {
        given: { C, t, Q, N }, unit: '', answer,
        ask: T(`Dosis boron $${Q}\\cdot10^{14}$ /cm² di permukaan didorong masuk ${t} menit di ${C} °C ($D=1.0\\,e^{-3.5\\ \\text{eV}/kT}$ cm²/s) ke wafer n $${s(N * 1e15)}$ /cm³. Berapa **µm** dalamnya sambungan?`, `A boron dose of $${Q}\\cdot10^{14}$ /cm² at the surface is driven in for ${t} minutes at ${C} °C ($D=1.0\\,e^{-3.5\\ \\text{eV}/kT}$ cm²/s) into an n-type wafer of $${s(N * 1e15)}$ /cm³. How many **µm** deep is the junction?`),
        steps: [`$D=${s(D)}\\ \\text{cm²/s},\\quad\\sqrt{Dt}=${f(1e4 * sqrt(d))}\\ \\text{µm}$`, `$C(0)=\\frac{Q}{\\sqrt{\\pi Dt}}=${s(top)}\\ \\text{/cm³}$`, `$x_j=2\\sqrt{Dt}\\sqrt{\\ln\\frac{C(0)}{N}}=${f(answer)}\\ \\text{µm}$`],
      };
    },
  },
  {
    id: 'fb-implan-panas', level: 'fb-panas', lesson: 'fb-implan', title: T('Sambungan setelah dipanaskan', 'The junction after the anneal'),
    make(rng) {
      const R = int(rng, 30, 60) * 10; const w = int(rng, 5, 9) * 10; const Q = int(rng, 1, 40); const d = int(rng, 2, 6) * 10; const N = pick(rng, [1, 2, 5]); const v = sqrt(w * w + d * d); const top = (Q * 1e12) / (sqrt(2 * PI) * v * 1e-7); const answer = R + v * sqrt(2 * log(top / (N * 1e16)));
      return {
        given: { R, w, Q, d, N }, unit: '', answer,
        ask: T(`Dosis $${s(Q * 1e12)}$ /cm² ditembakkan dengan $R_p=${R}$ nm, $\\Delta R_p=${w}$ nm, lalu dipanaskan dengan $\\sqrt{2Dt}=${d}$ nm. Wafernya berdoping lawan $${s(N * 1e16)}$ /cm³. Berapa **nm** dalamnya sambungan yang bawah (abaikan permukaan)?`, `A dose of $${s(Q * 1e12)}$ /cm² is implanted with $R_p=${R}$ nm, $\\Delta R_p=${w}$ nm, then annealed with $\\sqrt{2Dt}=${d}$ nm. The wafer has opposite doping of $${s(N * 1e16)}$ /cm³. How many **nm** deep is the lower junction (neglect the surface)?`),
        steps: [`$\\sigma=\\sqrt{${w}^2+${d}^2}=${f(v)}\\ \\text{nm}$`, `$C_p=\\frac{Q}{\\sqrt{2\\pi}\\sigma}=${s(top)}\\ \\text{/cm³}$`, `$x_j=${R}+${f(v)}\\sqrt{2\\ln\\frac{${s(top)}}{${s(N * 1e16)}}}=${f(answer)}\\ \\text{nm}$`],
      };
    },
  },
  {
    id: 'fb-pompa-bocor', level: 'fb-film', lesson: 'fb-vakum', title: T('Memompa ruang yang melepas gas', 'Pumping a chamber that releases gas'),
    make(rng) {
      const V = int(rng, 5, 60) * 10; const S = int(rng, 2, 20) * 100; const C = int(rng, 1, 10) * 100; const q = int(rng, 1, 40) / 1e3; const S1 = 1 / (1 / S + 1 / C); const pu = q / S1; const m = int(rng, 2, 9); const answer = (V / S1) * log((100 - pu) / ((m - 1) * pu));
      return {
        given: { V, S, C, q, m }, unit: 's', answer,
        ask: T(`Ruang ${V} L dipompa ${S} L/s lewat pipa ${C} L/s. Dindingnya melepas ${q} Pa·L/s. Berapa lama dari 100 Pa sampai ${m} kali tekanan akhirnya?`, `A ${V} L chamber is pumped at ${S} L/s through a pipe of ${C} L/s. Its walls release ${q} Pa·L/s. How long from 100 Pa to ${m} times its final pressure?`),
        steps: [`$S=\\frac{${S}\\cdot${C}}{${S + C}}=${f(S1)}\\ \\text{L/s}$`, `$p_\\infty=\\frac{${q}}{${f(S1)}}=${s(pu)}\\ \\text{Pa}$`, `$t=\\frac VS\\ln\\frac{100-p_\\infty}{${m - 1}\\,p_\\infty}=${f(answer)}\\ \\text{s}$`],
      };
    },
  },
  {
    id: 'fb-laju-cvd', level: 'fb-film', lesson: 'fb-cvd', title: T('Reaksi atau angkutan?', 'Reaction or transport?'),
    make(rng) {
      const C = int(rng, 14, 24) * 50; const E = int(rng, 15, 20) / 10; const h = int(rng, 5, 50) / 10; const G = int(rng, 1, 9); const ks = 1e7 * exp(-E / (KB * (C + 273.15))); const v = (ks * h) / (ks + h); const answer = v * G * 1e16 / 5e22 * 6e8;
      return {
        given: { C, E, h, G }, unit: '', answer,
        ask: T(`CVD silikon di ${C} °C: $k_s=10^7e^{-${E}\\ \\text{eV}/kT}$ cm/s, $h=${h}$ cm/s, $C_g=${G}\\cdot10^{16}$ /cm³, $N=5\\cdot10^{22}$ /cm³. Berapa **nm per menit**?`, `Silicon CVD at ${C} °C: $k_s=10^7e^{-${E}\\ \\text{eV}/kT}$ cm/s, $h=${h}$ cm/s, $C_g=${G}\\cdot10^{16}$ /cm³, $N=5\\cdot10^{22}$ /cm³. How many **nm per minute**?`),
        steps: [`$k_s=${s(ks)}\\ \\text{cm/s}$`, `$\\frac{k_sh}{k_s+h}=${s(v)}\\ \\text{cm/s}$`, T(ks < h ? 'Reaksi permukaan yang lebih membatasi.' : 'Angkutan gas yang lebih membatasi.', ks < h ? 'The surface reaction limits more.' : 'Gas transport limits more.'), T(`Kali $\\frac{C_g}{N}$: $${f(answer)}$ nm/menit`, `Times $\\frac{C_g}{N}$: $${f(answer)}$ nm a minute`)],
      };
    },
  },
  {
    id: 'fb-tepi-wafer', level: 'fb-film', lesson: 'fb-tabur', title: T('Seberapa tipis tepinya?', 'How thin is the edge?'),
    make(rng) {
      const R = pick(rng, [5, 7.5, 10, 15]); const h = int(rng, 8, 40) * 2.5; const flat = rng() < 0.5; const n = flat ? 2 : 1.5; const answer = 100 * (1 + (R / h) ** 2) ** -n;
      return {
        given: { R, h, flat }, unit: '%', answer,
        ask: T(`Sumber ${flat ? 'datar kecil' : 'titik'} ada ${h} cm tepat di bawah pusat wafer berjari-jari ${R} cm. Berapa persen tebal film di tepi dibanding di pusat?`, `A ${flat ? 'small flat' : 'point'} source is ${h} cm straight below the centre of a wafer of radius ${R} cm. What percentage of the thickness at the centre does the film have at the edge?`),
        steps: [`$\\frac{R^2}{h^2}=${f((R / h) ** 2)}$`, `$\\left(1+${f((R / h) ** 2)}\\right)^{-${n}}=${f(answer / 100)}$`],
      };
    },
  },
  {
    id: 'fb-derau-foton', level: 'fb-pola', lesson: 'fb-lito', title: T('Foton di dalam lubang', 'Photons in a hole'),
    make(rng) {
      const l = pick(rng, [13.5, 193, 248]); const w = l < 20 ? int(rng, 10, 40) : int(rng, 5, 20) * 10; const J = int(rng, 10, 80); const a = int(rng, 10, 60); const n = (J * 1e-17 * l) / (1239.84 * 1.602177e-19); const N = (n * PI * w * w * a) / 400; const answer = 100 / sqrt(N);
      return {
        given: { l, w, J, a }, unit: '%', answer,
        ask: T(`Lubang bergaris tengah ${w} nm dipapar ${J} mJ/cm² dengan cahaya ${l} nm, dan resistnya menyerap ${a}%. Berapa persen simpangan baku jumlah foton yang terserap?`, `A hole ${w} nm across is exposed to ${J} mJ/cm² of ${l} nm light, and the resist absorbs ${a}%. What percentage is the standard deviation of the number of absorbed photons?`),
        steps: [`$\\frac{hc}{\\lambda}=${f(1239.84 / l)}\\ \\text{eV}$`, T(`$${f(n)}$ foton per nm², $${f(N)}$ terserap di lubang`, `$${f(n)}$ photons per nm², $${f(N)}$ absorbed in the hole`), `$\\frac{1}{\\sqrt{${f(N)}}}=${f(answer)}\\%$`],
      };
    },
  },
  {
    id: 'fb-pilih-selektif', level: 'fb-pola', lesson: 'fb-etsa', title: T('Selektivitas yang cukup', 'Enough selectivity'),
    make(rng) {
      const d = int(rng, 5, 50) * 10; const a = int(rng, 1, 6); const b = int(rng, 2, 10); const m = int(rng, 5, 40) / 10; const x = ((1 + a / 100) * (1 + b / 100)) / (1 - b / 100) - (1 - a / 100); const answer = (d * x) / m;
      return {
        given: { d, a, b, m }, unit: '', answer,
        ask: T(`Film ${d} nm (tebal ±${a}%) dietsa dengan laju yang berbeda ±${b}% di seluruh wafer. Lapisan di bawahnya boleh hilang paling banyak ${m} nm. Berapa selektivitas terkecil (kasus terburuk)?`, `A ${d} nm film (thickness ±${a}%) is etched at a rate that differs by ±${b}% across the wafer. The layer below may lose at most ${m} nm. What is the least selectivity (worst case)?`),
        steps: [T('Tempat paling lambat selesai di $t=\\frac{d(1+a)}{r(1-b)}$. Tempat paling cepat dan tipis selesai di $\\frac{d(1-a)}{r(1+b)}$.', 'The slowest place is done at $t=\\frac{d(1+a)}{r(1-b)}$. The fastest, thinnest place is done at $\\frac{d(1-a)}{r(1+b)}$.'), T(`Selisihnya di laju tercepat: $${d}\\cdot${f(x)}=${f(d * x)}$ nm film`, `The difference at the fastest rate: $${d}\\cdot${f(x)}=${f(d * x)}$ nm of film`), `$\\frac{${f(d * x)}}{${m}}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'fb-beda-poles', level: 'fb-chip', lesson: 'fb-cmos', title: T('Memoles dua kepadatan', 'Polishing two densities'),
    make(rng) {
      const h = int(rng, 20, 80) * 10; const K = int(rng, 10, 40) * 10; const lo = int(rng, 2, 8) / 20; const hi = lo + int(rng, 2, 9) / 20; const answer = (1 - lo / hi) * h;
      return {
        given: { h, K, lo, hi }, unit: '', answer,
        ask: T(`Undakan ${h} nm dipoles, $K=${K}$ nm/menit untuk permukaan penuh. Satu daerah berkepadatan ${f(lo)}, satunya ${f(hi)}. Berapa **nm** tonjolan yang tersisa di daerah padat saat daerah jarang baru saja rata?`, `A ${h} nm step is polished, $K=${K}$ nm a minute for a full surface. One region has density ${f(lo)}, the other ${f(hi)}. How many **nm** of bump remain in the dense region when the sparse one has just become flat?`),
        steps: [T(`Daerah jarang rata di $t=\\frac{${f(lo)}\\cdot${h}}{${K}}=${f((lo * h) / K)}$ menit.`, `The sparse region is flat at $t=\\frac{${f(lo)}\\cdot${h}}{${K}}=${f((lo * h) / K)}$ minutes.`), T(`Daerah padat turun $\\frac{${K}}{${f(hi)}}t=${f((lo / hi) * h)}$ nm.`, `The dense region has dropped $\\frac{${K}}{${f(hi)}}t=${f((lo / hi) * h)}$ nm.`), `$${h}-${f((lo / hi) * h)}=${f(answer)}\\ \\text{nm}$`],
      };
    },
  },
  {
    id: 'fb-ganti-lembaran', level: 'fb-chip', lesson: 'fb-finfet', title: T('Berapa lembaran?', 'How many sheets?'),
    make(rng) {
      const H = int(rng, 30, 60); const t = int(rng, 5, 8); const P = int(rng, 24, 40); const w = int(rng, 15, 50); const u = int(rng, 4, 7); const F = w + int(rng, 14, 30); const need = (2 * H + t) / P; const one = (2 * (w + u)) / F; const answer = Math.ceil(need / one - 1e-9);
      return {
        given: { H, t, P, w, u, F }, unit: '', answer, tol: 0,
        ask: T(`Sirip setinggi ${H} nm setebal ${t} nm berjarak ulang ${P} nm mau diganti lembaran ${w} nm $\\times$ ${u} nm di tapak ${F} nm. Berapa lembaran paling sedikit supaya lebar efektif per tapaknya nggak turun?`, `Fins ${H} nm high and ${t} nm thick at a pitch of ${P} nm are to be replaced by sheets of ${w} nm $\\times$ ${u} nm on a footprint of ${F} nm. What is the least number of sheets that keeps the effective width per footprint?`),
        steps: [T(`Sirip: $\\frac{2\\cdot${H}+${t}}{${P}}=${f(need)}$`, `Fins: $\\frac{2\\cdot${H}+${t}}{${P}}=${f(need)}$`), T(`Satu lembaran: $\\frac{2(${w}+${u})}{${F}}=${f(one)}$`, `One sheet: $\\frac{2(${w}+${u})}{${F}}=${f(one)}$`), T(`$${f(need / one)}$, dibulatkan ke atas: ${answer}`, `$${f(need / one)}$, rounded up: ${answer}`)],
      };
    },
  },
  {
    id: 'fb-jarak-penguat', level: 'fb-chip', lesson: 'fb-kawat', title: T('Di mana penguat ulangnya?', 'Where do the repeaters go?'),
    make(rng) {
      const w = int(rng, 2, 20) * 10; const h = 2 * w; const rho = int(rng, 22, 70) / 10; const c = int(rng, 15, 25) / 100; const tau = int(rng, 3, 12) / 10; const r = (rho * 1e4) / (w * h); const answer = sqrt((1.38 * tau * 1e3) / (0.38 * r * c));
      return {
        given: { w, h, rho, c, tau }, unit: '', answer,
        ask: T(`Kawat ${w} nm $\\times$ ${h} nm berresistivitas ${rho} µΩ·cm dengan kapasitansi ${c} fF/µm. Penguat ulangnya punya $R_0C_0=${tau}$ ps (masukan sama besar dengan keluaran). Berapa **µm** jarak terbaik antar penguat?`, `A ${w} nm $\\times$ ${h} nm wire has resistivity ${rho} µΩ·cm and capacitance ${c} fF/µm. Its repeaters have $R_0C_0=${tau}$ ps (input as large as output). How many **µm** apart should they be?`),
        steps: [`$r=\\frac{\\rho}{A}=${f(r)}\\ \\Omega/\\text{µm}$`, `$rc=${f(r * c)}\\ \\text{fs/µm²}$`, `$\\ell=\\sqrt{\\frac{1.38\\cdot${f(tau * 1e3)}}{0.38\\cdot${f(r * c)}}}=${f(answer)}\\ \\text{µm}$`],
      };
    },
  },
];
