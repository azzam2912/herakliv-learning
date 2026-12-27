// Practice problems of the digital IC design lessons, one per lesson; format in ../signals/problems.js.
// tests/icd.js works out every answer another way.
const { ceil, floor, log, log2, max, sqrt } = Math;
const YEAR = 3.156e7;
const int = (rng, a, b) => a + floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const G = { inv: [1, 1, 'inverter'], nand2: [4 / 3, 2, 'NAND 2'], nand3: [5 / 3, 3, 'NAND 3'], nand4: [2, 4, 'NAND 4'], nor2: [5 / 3, 2, 'NOR 2'], nor3: [7 / 3, 3, 'NOR 3'] };
const rows = (n) => { let k = 0; for (let r = n; r > 2; r -= floor(r / 3)) k++; return k; };

export const IC_PROBLEMS = [
  {
    id: 'ic-cari-ambang', level: 'ic-gerbang', lesson: 'ic-inverter', title: T('Di mana inverternya beralih?', 'Where does the inverter switch?'),
    make(rng) {
      const V = int(rng, 8, 18) / 10; const vt = int(rng, 20, 35) / 100; const q = pick(rng, [0.25, 0.4, 0.5, 0.8, 1.5, 2, 3, 4]); const r = sqrt(q); const answer = (1e3 * (vt + r * (V - vt))) / (1 + r);
      return {
        given: { V, vt, q }, unit: '', answer,
        ask: T(`Inverter CMOS (hukum kuadrat) dengan catu ${V} V, kedua ambang ${vt} V, dan $\\frac{k_p}{k_n}=${q}$. Berapa **mV** titik ambangnya $V_M$?`, `A CMOS inverter (square law) with a ${V} V supply, both thresholds ${vt} V and $\\frac{k_p}{k_n}=${q}$. How many **mV** is its switching threshold $V_M$?`),
        steps: [`$r=\\sqrt{${q}}=${f(r)}$`, `$V_M=\\frac{${vt}+${f(r)}\\cdot${f(V - vt)}}{1+${f(r)}}=${f(answer / 1e3)}\\ \\text{V}$`],
      };
    },
  },
  {
    id: 'ic-rantai-beban', level: 'ic-gerbang', lesson: 'ic-tunda', title: T('Menggerakkan beban besar', 'Driving a large load'),
    make(rng) {
      const F = int(rng, 5, 400) * 10; const N = int(rng, 2, 6); const tau = int(rng, 10, 50) / 10; const p = pick(rng, [0.5, 1, 1.5]); const s = F ** (1 / N); const answer = tau * N * (s + p);
      return {
        given: { F, N, tau, p }, unit: '', answer,
        ask: T(`Rantai ${N} inverter menggerakkan beban ${F} kali kapasitansi masukannya. $\\tau=${tau}$ ps dan $p=${p}$. Berapa **ps** tunda terkecilnya?`, `A chain of ${N} inverters drives a load ${F} times its input capacitance. $\\tau=${tau}$ ps and $p=${p}$. How many **ps** is its least delay?`),
        steps: [T(`Perbandingan tiap tahap $${F}^{1/${N}}=${f(s)}$`, `Ratio per stage $${F}^{1/${N}}=${f(s)}$`), `$${N}\\cdot${tau}(${f(s)}+${p})=${f(answer)}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'ic-hitung-aktivitas', level: 'ic-gerbang', lesson: 'ic-daya', title: T('Seberapa sering ia naik?', 'How often does it rise?'),
    make(rng) {
      const kind = pick(rng, ['NAND', 'NOR', 'XOR']); const n = int(rng, 2, 4); const a = int(rng, 1, 9) / 10; const one = { NAND: 1 - a ** n, NOR: (1 - a) ** n, XOR: (1 - (1 - 2 * a) ** n) / 2 }[kind]; const answer = one * (1 - one);
      return {
        given: { kind, n, a }, unit: '', answer,
        ask: T(`${kind} ${n} masukan menerima masukan acak yang bebas, masing-masing 1 dengan peluang ${a}, baru tiap siklus. Berapa aktivitas $\\alpha$ keluarannya (peluang naik per siklus)?`, `A ${n}-input ${kind} gets independent random inputs, each 1 with probability ${a}, fresh every cycle. What is the activity $\\alpha$ of its output (the chance of a rise per cycle)?`),
        steps: [T(`Peluang keluaran 1: $${{ NAND: `1-${a}^${n}`, NOR: `(1-${a})^${n}`, XOR: `\\frac{1-(1-2\\cdot${a})^${n}}2` }[kind]}=${f(one)}$`, `The chance of a 1: $${{ NAND: `1-${a}^${n}`, NOR: `(1-${a})^${n}`, XOR: `\\frac{1-(1-2\\cdot${a})^${n}}2` }[kind]}=${f(one)}$`), T(`Tadi 0, sekarang 1: $${f(1 - one)}\\cdot${f(one)}=${f(answer)}$`, `0 before, 1 now: $${f(1 - one)}\\cdot${f(one)}=${f(answer)}$`)],
      };
    },
  },
  {
    id: 'ic-elmore-nand', level: 'ic-gerbang', lesson: 'ic-statis', title: T('NAND yang terlalu lebar', 'A NAND that is too wide'),
    make(rng) {
      const n = int(rng, 2, 8); const h = int(rng, 1, 12); const rc = int(rng, 5, 30) / 10; const own = (n * n + 5 * n) / 2; const answer = rc * (own + 3 * h);
      return {
        given: { n, h, rc }, unit: '', answer,
        ask: T(`NAND ${n} masukan (NMOS selebar ${n}, PMOS selebar 2, difusi di antara NMOS dipakai bersama) menggerakkan ${h} inverter satuan (3C masing-masing). $RC=${rc}$ ps. Berapa **ps** tunda Elmore turun di kasus terburuk?`, `A ${n}-input NAND (NMOS of width ${n}, PMOS of width 2, shared diffusion between the NMOS) drives ${h} unit inverters (3C each). $RC=${rc}$ ps. How many **ps** is the worst-case falling Elmore delay?`),
        steps: [T(`Simpul dalam: $\\frac{${n}\\cdot${n - 1}}2RC=${(n * (n - 1)) / 2}RC$`, `Inner nodes: $\\frac{${n}\\cdot${n - 1}}2RC=${(n * (n - 1)) / 2}RC$`), T(`Keluaran: $(3\\cdot${n}+3\\cdot${h})RC=${3 * n + 3 * h}RC$`, `Output: $(3\\cdot${n}+3\\cdot${h})RC=${3 * n + 3 * h}RC$`), `$${f(own + 3 * h)}\\cdot${rc}=${f(answer)}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'ic-rantai-transmisi', level: 'ic-gerbang', lesson: 'ic-pass', title: T('Buffer di rantai transmisi', 'Buffers in a transmission chain'),
    make(rng) {
      const m = int(rng, 2, 8); const k = int(rng, 2, 6); const rc = int(rng, 5, 40) / 10; const tb = int(rng, 8, 40); const answer = k * ((m * (m + 1) * rc) / 2 + tb);
      return {
        given: { m, k, rc, tb }, unit: '', answer,
        ask: T(`${m * k} gerbang transmisi berantai ($RC=${rc}$ ps per gerbang) dibagi jadi kelompok ${m}, masing-masing diakhiri buffer ${tb} ps. Berapa **ps** tunda totalnya?`, `${m * k} transmission gates in a chain ($RC=${rc}$ ps per gate) are cut into groups of ${m}, each ending in a ${tb} ps buffer. How many **ps** is the total delay?`),
        steps: [T(`Satu kelompok: $\\frac{${m}\\cdot${m + 1}}2\\cdot${rc}+${tb}=${f(answer / k)}$ ps`, `One group: $\\frac{${m}\\cdot${m + 1}}2\\cdot${rc}+${tb}=${f(answer / k)}$ ps`), `$${k}\\cdot${f(answer / k)}=${f(answer)}\\ \\text{ps}$`, T(`Kelompok terbaik: $\\sqrt{\\frac{2\\cdot${tb}}{${rc}}}=${f(sqrt((2 * tb) / rc), 2)}$`, `The best group: $\\sqrt{\\frac{2\\cdot${tb}}{${rc}}}=${f(sqrt((2 * tb) / rc), 2)}$`)],
      };
    },
  },
  {
    id: 'ic-muatan-hilang', level: 'ic-gerbang', lesson: 'ic-dinamis', title: T('Muatan yang terbagi', 'Shared charge'),
    make(rng) {
      const V = int(rng, 7, 15) / 10; const vt = int(rng, 20, 35) / 100; const cl = int(rng, 5, 20); const ca = int(rng, 1, 12); const x = ca / cl; const shut = x <= vt / (V - vt); const answer = 1e3 * (shut ? x * (V - vt) : (V * ca) / (ca + cl));
      return {
        given: { V, vt, cl, ca }, unit: '', answer,
        ask: T(`Simpul dinamis ${cl} fF di ${V} V tersambung lewat NMOS bergerbang ${V} V ($V_T=${vt}$ V) ke simpul dalam kosong ${ca} fF. Berapa **mV** turunnya?`, `A ${cl} fF dynamic node at ${V} V is connected through an NMOS with its gate at ${V} V ($V_T=${vt}$ V) to an empty inner node of ${ca} fF. By how many **mV** does it drop?`),
        steps: [`$\\frac{C_a}{C_L}=${f(x)},\\quad\\frac{V_T}{V-V_T}=${f(vt / (V - vt))}$`, shut ? T(`NMOS menutup lebih dulu: $${f(x)}\\cdot${f(V - vt)}=${f(answer / 1e3)}$ V`, `The NMOS shuts first: $${f(x)}\\cdot${f(V - vt)}=${f(answer / 1e3)}$ V`) : T(`Keduanya bertemu: $\\frac{${ca}}{${ca + cl}}\\cdot${V}=${f(answer / 1e3)}$ V`, `The two meet: $\\frac{${ca}}{${ca + cl}}\\cdot${V}=${f(answer / 1e3)}$ V`)],
      };
    },
  },
  {
    id: 'ic-ukur-jalur', level: 'ic-blok', lesson: 'ic-usaha', title: T('Tunda sebuah jalur', 'The delay of a path'),
    make(rng) {
      const path = Array.from({ length: int(rng, 3, 5) }, () => pick(rng, Object.keys(G))); const B = int(rng, 1, 6); const H = int(rng, 4, 80); const g = path.reduce((a, k) => a * G[k][0], 1); const p = path.reduce((a, k) => a + G[k][1], 0); const F = g * B * H; const n = path.length; const answer = n * F ** (1 / n) + p; const names = path.map((k) => G[k][2]).join(', ');
      return {
        given: { gates: path.map((k) => G[k].slice(0, 2)), B, H }, unit: '', answer,
        ask: T(`Jalur ${names}. Gerbang pertama menggerakkan ${B} jalur seperti ini, dan beban akhirnya ${H} kali kapasitansi masukan. Berapa tunda terkecilnya, dalam satuan $\\tau$? (NAND $n$: $g=\\frac{n+2}3$, NOR $n$: $g=\\frac{2n+1}3$, $p=n$)`, `A path of ${names}. The first gate feeds ${B} such paths, and the final load is ${H} times the input capacitance. What is its least delay, in units of $\\tau$? (NAND $n$: $g=\\frac{n+2}3$, NOR $n$: $g=\\frac{2n+1}3$, $p=n$)`),
        steps: [`$G=${f(g)},\\quad F=GBH=${f(F)}$`, `$F^{1/${n}}=${f(F ** (1 / n))}$`, `$${n}\\cdot${f(F ** (1 / n))}+${p}=${f(answer)}$`],
      };
    },
  },
  {
    id: 'ic-hitung-sel', level: 'ic-blok', lesson: 'ic-jumlah', title: T('Harga sebuah penjumlah', 'The price of an adder'),
    make(rng) {
      const m = int(rng, 3, 8); const n = 2 ** m; const kogge = rng() < 0.5; const cost = int(rng, 6, 14); const cells = kogge ? n * m - n + 1 : 2 * n - 2 - m; const answer = cells * cost;
      return {
        given: { n, kogge, cost }, unit: '', answer, tol: 0,
        ask: T(`Penjumlah ${kogge ? 'Kogge-Stone' : 'Brent-Kung'} ${n} bit memakai sel prefix ${cost} transistor. Berapa transistor di jaringan prefix-nya?`, `A ${n}-bit ${kogge ? 'Kogge-Stone' : 'Brent-Kung'} adder uses prefix cells of ${cost} transistors. How many transistors are in its prefix network?`),
        steps: [kogge ? `$n\\log_2n-n+1=${cells}$` : `$2n-2-\\log_2n=${cells}$`, `$${cells}\\cdot${cost}=${answer}$`],
      };
    },
  },
  {
    id: 'ic-tunda-kali', level: 'ic-blok', lesson: 'ic-kali', title: T('Berapa cepat pengalinya?', 'How fast is the multiplier?'),
    make(rng) {
      const n = pick(rng, [8, 16, 24, 32, 48, 64]); const booth = rng() < 0.5; const fa = int(rng, 10, 40); const cell = int(rng, 8, 25); const enc = booth ? int(rng, 10, 40) : 0; const r = booth ? n / 2 : n; const k = rows(r); const m = ceil(log2(2 * n)); const answer = enc + k * fa + m * cell;
      return {
        given: { r, n, fa, cell, enc }, unit: '', answer, tol: 0,
        ask: T(`Pengali ${n}×${n} bit ${booth ? `dengan Booth basis 4 (penyandinya ${enc} ps, ${r} baris)` : 'tanpa Booth'}: pohon Wallace dengan full adder ${fa} ps, lalu penjumlah Kogge-Stone ${2 * n} bit dengan ${cell} ps per tingkat prefix. Berapa **ps** semuanya (abaikan yang lain)?`, `A ${n}×${n}-bit multiplier ${booth ? `with radix-4 Booth (${enc} ps for recoding, ${r} rows)` : 'without Booth'}: a Wallace tree of ${fa} ps full adders, then a ${2 * n}-bit Kogge-Stone adder at ${cell} ps per prefix level. How many **ps** in all (neglect the rest)?`),
        steps: [T(`${r} baris: ${k} tingkat (batasnya 2, 3, 4, 6, 9, 13, 19, 28, 42, 63, 94)`, `${r} rows: ${k} levels (the limits are 2, 3, 4, 6, 9, 13, 19, 28, 42, 63, 94)`), T(`Penjumlah: $\\lceil\\log_2${2 * n}\\rceil=${m}$ tingkat`, `Adder: $\\lceil\\log_2${2 * n}\\rceil=${m}$ levels`), `$${enc}+${k}\\cdot${fa}+${m}\\cdot${cell}=${answer}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'ic-periode-latch', level: 'ic-waktu', lesson: 'ic-register', title: T('Meminjam sejauh mungkin', 'Borrowing as far as it goes'),
    make(rng) {
      const d = Array.from({ length: 4 }, () => int(rng, 6, 40) * 10); const su = int(rng, 1, 4) * 10; const loop = d.reduce((a, b) => a + b, 0) / 2; let run = 0; for (let j = 1; j <= 3; j++) for (let i = 0; i < 4; i++) { let sum = 0; for (let k = 0; k < j; k++) sum += d[(i + k) % 4]; run = max(run, (2 * (sum + su)) / (j + 1)); } const answer = max(loop, run);
      return {
        given: { d, su }, unit: '', answer, tol: 0.001,
        ask: T(`Loop dua siklus dengan 4 latch dua fase. Tunda antar latch (termasuk $t_{dq}$): ${d.join(', ')} ps, $t_{su}=${su}$ ps, clock 50%. Berapa **ps** periode terkecilnya?`, `A two-cycle loop with 4 two-phase latches. The delays between latches (with $t_{dq}$): ${d.join(', ')} ps, $t_{su}=${su}$ ps, a 50% clock. How many **ps** is the least period?`),
        steps: [T(`Satu putaran dalam 2 periode: $\\frac{${d.join('+')}}2=${f(loop)}$ ps`, `One lap in 2 periods: $\\frac{${d.join('+')}}2=${f(loop)}$ ps`), T(`Deretan $j$ tahap butuh $T\\ge\\frac{2(\\sum D+t_{su})}{j+1}$. Yang terburuk: ${f(run)} ps`, `A run of $j$ stages needs $T\\ge\\frac{2(\\sum D+t_{su})}{j+1}$. The worst: ${f(run)} ps`), T(`Yang lebih besar: ${f(answer)} ps`, `The larger one: ${f(answer)} ps`)],
      };
    },
  },
  {
    id: 'ic-waktu-tunggu', level: 'ic-waktu', lesson: 'ic-meta', title: T('Berapa lama harus menunggu?', 'How long must it wait?'),
    make(rng) {
      const tau = int(rng, 8, 40); const T0 = int(rng, 5, 50); const fc = int(rng, 5, 40) / 10; const fd = int(rng, 1, 40) * 10; const years = pick(rng, [10, 100, 1000, 10000]); const N = 10 ** int(rng, 0, 9); const rate = T0 * 1e-12 * fc * 1e9 * fd * 1e6 * N; const answer = tau * log(rate * years * YEAR); const e = Math.round(Math.log10(N));
      return {
        given: { tau, T0, fc, fd, years, N }, unit: '', answer,
        ask: T(`Sinkroniser dengan $\\tau=${tau}$ ps, $T_0=${T0}$ ps, clock ${fc} GHz, dan data berubah ${fd} juta kali per detik. Ada $10^{${e}}$ buah di semua chip yang terjual. Berapa **ps** waktu tunggu supaya rata-rata hanya satu yang gagal tiap ${years} tahun? ($3.156\\cdot10^7$ s per tahun)`, `Synchronisers with $\\tau=${tau}$ ps, $T_0=${T0}$ ps, a ${fc} GHz clock and data changing ${fd} million times a second. There are $10^{${e}}$ of them in all chips sold. How many **ps** must they wait so that on average one fails every ${years} years? ($3.156\\cdot10^7$ s a year)`),
        steps: [T(`Laju tanpa menunggu: $N T_0f_cf_d=${rate.toExponential(3).replace(/e\+?(-?\d+)/, '\\cdot10^{$1}')}$ per detik`, `The rate without waiting: $N T_0f_cf_d=${rate.toExponential(3).replace(/e\+?(-?\d+)/, '\\cdot10^{$1}')}$ per second`), `$t=\\tau\\ln(${(rate * years * YEAR).toExponential(3).replace(/e\+?(-?\d+)/, '\\cdot10^{$1}')})=${f(answer)}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'ic-seberang-chip', level: 'ic-waktu', lesson: 'ic-kawat', title: T('Menyeberangi chip', 'Crossing the chip'),
    make(rng) {
      const r = int(rng, 5, 60) / 10; const c = int(rng, 15, 30) / 100; const tau = int(rng, 3, 10) / 10; const L = int(rng, 1, 20); const s = sqrt(tau * 1e-12 * r * c * 1e-15); const k = 2 * sqrt(1.38 * 0.38) + 1.38; const answer = k * s * L * 1e3 * 1e12;
      return {
        given: { r, c, tau, L }, unit: '', answer,
        ask: T(`Kawat ${L} mm dengan $r=${r}$ Ω/µm dan $c=${c}$ fF/µm dipasangi penguat ulang optimal, $R_0C_0=${tau}$ ps (masukan sama besar dengan keluaran). Berapa **ps** tundanya?`, `A ${L} mm wire with $r=${r}$ Ω/µm and $c=${c}$ fF/µm gets optimal repeaters, $R_0C_0=${tau}$ ps (input as large as output). How many **ps** is its delay?`),
        steps: [`$\\frac T\\ell=\\left(2\\sqrt{1.38\\cdot0.38}+1.38\\right)\\sqrt{R_0C_0rc}=2.828\\cdot${f(s * 1e15)}\\ \\text{fs/µm}$`, `$${f(k * s * 1e15)}\\ \\text{fs/µm}\\cdot${L * 1000}\\ \\text{µm}=${f(answer)}\\ \\text{ps}$`],
      };
    },
  },
  {
    id: 'ic-dua-putaran', level: 'ic-waktu', lesson: 'ic-clock', title: T('Skew yang berguna', 'Useful skew'),
    make(rng) {
      const [ab, ba, bc, ca] = Array.from({ length: 4 }, () => int(rng, 10, 50) * 10); const one = (ab + ba) / 2; const two = (ab + bc + ca) / 3; const answer = max(one, two);
      return {
        given: { ab, ba, bc, ca }, unit: '', answer, tol: 0.001,
        ask: T(`Register A, B, C dengan tunda (termasuk $t_{cq}+t_{su}$): A ke B ${ab} ps, B ke A ${ba} ps, B ke C ${bc} ps, C ke A ${ca} ps. Waktu clock tiap register bebas dipilih. Berapa **ps** periode terkecilnya?`, `Registers A, B, C with delays (with $t_{cq}+t_{su}$): A to B ${ab} ps, B to A ${ba} ps, B to C ${bc} ps, C to A ${ca} ps. The clock time of each register is free. How many **ps** is the least period?`),
        steps: [`$\\frac{${ab}+${ba}}2=${f(one)}$`, `$\\frac{${ab}+${bc}+${ca}}3=${f(two)}$`, T(`Putaran terburuk: ${f(answer)} ps. Tanpa skew: ${max(ab, ba, bc, ca)} ps`, `The worst loop: ${f(answer)} ps. Without skew: ${max(ab, ba, bc, ca)} ps`)],
      };
    },
  },
  {
    id: 'ic-angkat-nol', level: 'ic-sistem', lesson: 'ic-memori', title: T('Angka 0 yang terangkat', 'The lifted 0'),
    make(rng) {
      const V = int(rng, 7, 13) / 10; const vt = int(rng, 20, 35) / 100; const b = int(rng, 8, 40) / 10; const u = V - vt; const answer = 1e3 * u * (1 - sqrt(b / (1 + b)));
      return {
        given: { V, vt, b }, unit: '', answer,
        ask: T(`Sel SRAM 6T dibaca di catu ${V} V, $V_T=${vt}$ V, dan penarik bawahnya ${b} kali sekuat transistor akses. Kabel bitnya tetap di ${V} V. Berapa **mV** simpul yang menyimpan 0 terangkat?`, `A 6T SRAM cell is read at ${V} V, $V_T=${vt}$ V, with pull-downs ${b} times as strong as the access transistors. The bit line stays at ${V} V. By how many **mV** is the node holding a 0 lifted?`),
        steps: [`$u=${f(u)}\\ \\text{V},\\quad\\sqrt{\\frac{${b}}{${f(1 + b)}}}=${f(sqrt(b / (1 + b)))}$`, `$\\Delta=${f(u)}(1-${f(sqrt(b / (1 + b)))})=${f(answer)}\\ \\text{mV}$`, answer < 1e3 * vt ? T('Di bawah $V_T$: bacanya aman.', 'Below $V_T$: the read is safe.') : T('Di atas $V_T$: bacanya bisa merusak isinya.', 'Above $V_T$: the read may destroy the content.')],
      };
    },
  },
  {
    id: 'ic-banyak-inti', level: 'ic-sistem', lesson: 'ic-hemat', title: T('Lebih banyak, lebih pelan', 'More and slower'),
    make(rng) {
      const N = int(rng, 2, 6); const V = int(rng, 8, 16) / 10; const vt = int(rng, 20, 35) / 100; const o = int(rng, 0, 6) * 5; const q = (N * V) / (V - vt) ** 2; const b = 2 * vt + 1 / q; const v = (b + sqrt(b * b - 4 * vt * vt)) / 2; const answer = (100 + o) * (v / V) ** 2;
      return {
        given: { N, V, vt, o }, unit: '%', answer,
        ask: T(`Satu inti di ${V} V ($V_T=${vt}$ V, tunda $\\propto\\frac V{(V-V_T)^2}$) diganti ${N} inti yang masing-masing ${N} kali lebih pelan, dengan kapasitansi tambahan ${o}%. Berapa persen daya pengalihannya dibanding semula?`, `One core at ${V} V ($V_T=${vt}$ V, delay $\\propto\\frac V{(V-V_T)^2}$) is replaced by ${N} cores, each ${N} times slower, with ${o}% of extra capacitance. What percentage of the original switching power do they take?`),
        steps: [`$\\frac{V_N}{(V_N-${vt})^2}=${N}\\cdot${f(V / (V - vt) ** 2)}=${f(q)}$`, T(`Persamaan kuadrat, akar di atas $V_T$: $V_N=${f(v)}$ V`, `A quadratic, with the root above $V_T$: $V_N=${f(v)}$ V`), `$${f(1 + o / 100)}\\left(\\frac{${f(v)}}{${V}}\\right)^2=${f(answer / 100)}$`],
      };
    },
  },
  {
    id: 'ic-vektor-acak', level: 'ic-sistem', lesson: 'ic-uji', title: T('Berapa vektor acak?', 'How many random vectors?'),
    make(rng) {
      const n = int(rng, 4, 14); const c = pick(rng, [90, 95, 99, 99.9]); const answer = ceil(log(1 - c / 100) / log(1 - 2 ** -n));
      return {
        given: { n, c }, unit: '', answer, tol: 0,
        ask: T(`Keluaran sebuah AND ${n} masukan terpaku di 0, dan masukannya bisa diatur langsung. Paling sedikit berapa vektor acak supaya cacat itu tertangkap dengan peluang minimal ${c}%?`, `The output of a ${n}-input AND is stuck at 0, and its inputs can be set directly. What is the least number of random vectors that catches it with a probability of at least ${c}%?`),
        steps: [T(`Hanya satu dari $2^{${n}}=${2 ** n}$ vektor yang menangkapnya.`, `Only one of $2^{${n}}=${2 ** n}$ vectors catches it.`), `$N\\ge\\frac{\\ln${f(1 - c / 100)}}{\\ln(1-2^{-${n}})}=${f(log(1 - c / 100) / log(1 - 2 ** -n), 6)}$`, T(`Dibulatkan ke atas: ${answer}`, `Rounded up: ${answer}`)],
      };
    },
  },
];
