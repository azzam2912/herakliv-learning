// Practice problems with random numbers for complex digital systems; format as in problems.js, which merges them in.
import { subtracting } from './graphs-sk.js';

const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });

export const SOC_PROBLEMS = [
  problem('sk-l-spek', 'sk-alur', 'sk-spek', T('Clock untuk FPB', 'Clocks for a GCD'), (rng) => {
    const g = int(rng, 1, 6); const [a, b] = [g * int(rng, 5, 40), g * int(rng, 2, 12)]; const answer = subtracting(a, b);
    const steps = []; for (let [x, z] = [a, b]; z;) { if (x < z) { steps.push(T(`tukar: $(${z}, ${x})$`, `swap: $(${z}, ${x})$`)); [x, z] = [z, x]; } else { const q = Math.floor(x / z); steps.push(T(`${q} pengurangan: $(${x - q * z}, ${z})$`, `${q} subtraction${q > 1 ? 's' : ''}: $(${x - q * z}, ${z})$`)); x -= q * z; } }
    return { given: { a, b }, tol: 0, unit: '', answer,
      ask: T(`Mesin FPB: selesai kalau $z = 0$, tukar kalau $x < z$, selain itu $x \\leftarrow x - z$. Satu clock per langkah, juga untuk selesai. Berapa clock untuk $(${a}, ${b})$?`, `A GCD engine: finish if $z = 0$, swap if $x < z$, otherwise $x \\leftarrow x - z$. One clock per step, also for finishing. How many clocks for $(${a}, ${b})$?`),
      steps: [...steps, T(`Ditambah satu untuk selesai: ${answer}.`, `Plus one to finish: ${answer}.`)] };
  }),
  problem('sk-l-kabel', 'sk-alur', 'sk-kabel', T('Berapa clock kawatnya?', 'How many clocks of wire?'), (rng) => {
    const [mm, tau, period, reg] = [int(rng, 4, 30), int(rng, 5, 15) * 10, pick(rng, [250, 400, 500, 625, 800, 1000]), int(rng, 6, 16) * 10]; const answer = Math.ceil((mm * tau) / (period - reg));
    return { given: { mm, tau, period, reg }, tol: 0, unit: '', answer,
      ask: T(`Kawat ${mm} mm dengan tunda ${tau} ps/mm, periode ${period} ps, dan register makan ${reg} ps tiap clock. Berapa clock?`, `A ${mm} mm wire with a delay of ${tau} ps/mm, a period of ${period} ps, and registers taking ${reg} ps of each clock. How many clocks?`),
      steps: [`$${mm}\\cdot${tau} = ${mm * tau}\\text{ ps}$`, `$\\left\\lceil\\frac{${mm * tau}}{${period} - ${reg}}\\right\\rceil = ${answer}$`] };
  }),
  problem('sk-l-petakan', 'sk-alur', 'sk-petakan', T('Tingkat tabel paling sedikit', 'The fewest levels of tables'), (rng) => {
    const [k, n] = [int(rng, 3, 6), int(rng, 8, 400)]; let [answer, r] = [0, 1]; while (r < n) { r *= k; answer++; }
    return { given: { k, n }, tol: 0, unit: '', answer,
      ask: T(`Satu keluaran bergantung pada ${n} sinyal. Paling sedikit berapa tingkat tabel ${k} masukan?`, `One output depends on ${n} signals. At least how many levels of ${k}-input tables?`),
      steps: [`$${k}^{${answer - 1}} = ${r / k} < ${n} \\le ${k}^{${answer}} = ${r}$`] };
  }),
  problem('sk-l-sta', 'sk-alur', 'sk-sta', T('Slack', 'Slack'), (rng) => {
    const [ghz, cq, su, gates, each] = [pick(rng, [0.5, 0.8, 1, 1.25, 1.6, 2]), int(rng, 4, 12) * 10, int(rng, 3, 8) * 10, int(rng, 6, 24), int(rng, 15, 60)]; const T0 = 1000 / ghz; const answer = (T0 - cq - su - gates * each) * 1e-12;
    return { given: { ghz, cq, su, gates, each }, unit: 's', answer,
      ask: T(`Clock ${ghz} GHz, $t_{cq} = ${cq}$ ps, setup ${su} ps. Jalur terpanjang ${gates} gerbang dengan ${each} ps masing-masing. Slack-nya (negatif kalau gagal)?`, `Clock ${ghz} GHz, $t_{cq} = ${cq}$ ps, setup ${su} ps. The longest path has ${gates} gates of ${each} ps each. The slack (negative if it fails)?`),
      steps: [`$T = ${f(T0)}\\text{ ps}$`, `$${f(T0)} - ${cq} - ${su} - ${gates}\\cdot${each} = ${f(answer * 1e12)}\\text{ ps}$`] };
  }),
  problem('sk-l-gerbang', 'sk-alur', 'sk-gerbang', T('Daya clock yang tersisa', 'Clock power that remains'), (rng) => {
    const [p, m, c] = [int(rng, 1, 12) / 2, pick(rng, [4, 8, 16, 32]), int(rng, 2, 5)]; const answer = 100 * (1 - (1 - p / 100) ** m + c / m);
    return { given: { p, m, c }, unit: '%', answer,
      ask: T(`Register berubah dengan peluang ${p}% per clock, saling bebas. Satu gerbang clock per ${m} register, dan gerbang itu makan sebanyak ${c} register. Berapa persen daya clock yang tersisa?`, `Registers change with probability ${p}% per clock, independently. One clock gate serves ${m} registers and uses as much as ${c} registers. What percentage of the clock power remains?`),
      steps: [`$1 - ${f(1 - p / 100, 5)}^{${m}} = ${f(1 - (1 - p / 100) ** m)}$`, `$${f(1 - (1 - p / 100) ** m)} + \\frac{${c}}{${m}} = ${f(answer)}\\%$`] };
  }),
  problem('sk-l-transaksi', 'sk-susun', 'sk-transaksi', T('Fork, join, dan FIFO', 'Fork, join and a FIFO'), (rng) => {
    const slow = int(rng, 6, 30); const fast = int(rng, 1, slow - 3); const extra = int(rng, 0, slow - fast + 3); const answer = Math.min(1, (fast + extra) / slow);
    return { given: { slow, fast, extra }, unit: '', answer,
      ask: T(`Aliran bercabang ke jalur ${slow} tahap dan jalur ${fast} tahap, lalu bertemu lagi. Jalur pendeknya diberi FIFO ${extra} tempat. Berapa data per clock?`, `A stream forks into a path of ${slow} stages and one of ${fast}, then joins again. The short path gets a FIFO of ${extra} places. How many items per clock?`),
      steps: [T(`Jalur pendek menampung $${fast} + ${extra} = ${fast + extra}$ data, dan tiap data tinggal ${slow} clock.`, `The short path holds $${fast} + ${extra} = ${fast + extra}$ items, and each stays for ${slow} clocks.`), `$\\min\\left(1, \\frac{${fast + extra}}{${slow}}\\right) = ${f(answer)}$`] };
  }),
  problem('sk-l-axi', 'sk-susun', 'sk-axi', T('Permintaan yang bertumpuk', 'Requests under way'), (rng) => {
    const [gbs, ns, bytes] = [pick(rng, [6.4, 12.8, 16, 25.6]), int(rng, 6, 30) * 10, pick(rng, [32, 64, 128])]; const answer = Math.ceil((gbs * ns) / bytes - 1e-9);
    return { given: { gbs, ns, bytes }, tol: 0, unit: '', answer,
      ask: T(`Memori ${gbs} GB/s dengan waktu bolak-balik ${ns} ns, tiap permintaan ${bytes} byte. Paling sedikit berapa permintaan harus bertumpuk untuk laju penuh?`, `A ${gbs} GB/s memory with a round trip of ${ns} ns, ${bytes} bytes per request. At least how many requests must be under way for the full rate?`),
      steps: [T(`Yang di perjalanan: $${gbs}\\cdot${ns} = ${f(gbs * ns, 5)}$ byte.`, `In flight: $${gbs}\\cdot${ns} = ${f(gbs * ns, 5)}$ bytes.`), `$\\left\\lceil\\frac{${f(gbs * ns, 5)}}{${bytes}}\\right\\rceil = ${answer}$`] };
  }),
  problem('sk-l-jaringan', 'sk-susun', 'sk-jaringan', T('Jarak rata-rata di mesh', 'Mean distance in a mesh'), (rng) => {
    const [a, b] = [int(rng, 2, 12), int(rng, 2, 12)]; const answer = (a * a - 1) / (3 * a) + (b * b - 1) / (3 * b);
    return { given: { a, b }, unit: '', answer,
      ask: T(`Mesh $${a}\\times${b}$, tujuan acak merata (termasuk diri sendiri). Rata-rata lompatan?`, `A $${a}\\times${b}$ mesh with uniformly random destinations (itself included). The mean number of hops?`),
      steps: [`$\\frac{${a}^2-1}{3\\cdot${a}} + \\frac{${b}^2-1}{3\\cdot${b}} = ${f(answer)}$`] };
  }),
  problem('sk-l-letak', 'sk-susun', 'sk-letak', T('Setengah keliling', 'Half the perimeter'), (rng) => {
    const pins = Array.from({ length: 3 }, () => [int(rng, 0, 20), int(rng, 0, 20)]); const wide = (i) => Math.max(...pins.map((p) => p[i])) - Math.min(...pins.map((p) => p[i])); const answer = wide(0) + wide(1);
    return { given: { pins }, tol: 0, unit: '', answer,
      ask: T(`Tiga pin di ${pins.map((p) => `$(${p})$`).join(', ')}. Panjang kawat tegak lurus paling sedikit yang menyambung ketiganya?`, `Three pins at ${pins.map((p) => `$(${p})$`).join(', ')}. The least right-angled wire length that joins all three?`),
      steps: [T(`Lebar ${wide(0)}, tinggi ${wide(1)}. Untuk tiga pin setengah kelilingnya tepat.`, `Width ${wide(0)}, height ${wide(1)}. For three pins half the perimeter is exact.`), `$${wide(0)} + ${wide(1)} = ${answer}$`] };
  }),
  problem('sk-l-akhir', 'sk-susun', 'sk-akhir', T('Simpangan sebuah jalur', 'The spread of a path'), (rng) => {
    const [g, l, n] = [int(rng, 2, 7), int(rng, 5, 15), int(rng, 6, 50)]; const answer = Math.sqrt(g * g + (l * l) / n);
    return { given: { g, l, n }, unit: '%', answer,
      ask: T(`Tunda seluruh chip bervariasi ${g}%, dan tiap gerbang ${l}% lagi secara bebas. Simpangan baku relatif jalur ${n} gerbang?`, `The delay of a whole chip varies by ${g}%, and each gate by another ${l}% on its own. The relative standard deviation of a path of ${n} gates?`),
      steps: [`$\\sqrt{${g}^2 + \\frac{${l}^2}{${n}}} = ${f(answer)}\\%$`] };
  }),
];
