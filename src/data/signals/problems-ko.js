// Practice problems with random numbers for the control lessons; format as in problems.js, which merges them in.
const { PI, abs, atan, ceil, exp, log, sin, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const problem = (id, level, lesson, title, make) => ({ id, level, lesson, title, make });

export const CONTROL_PROBLEMS = [
  problem('ko-tau-loop', 'ko-model', 'ko-umpan-balik', T('Umpan balik mempercepat', 'Feedback speeds things up'), (rng) => {
    const k = int(rng, 2, 9) / 10; const tau = int(rng, 5, 60) * 10; const C = int(rng, 5, 60); const answer = tau / (1 + k * C);
    return { given: { k, tau, C }, unit: 's', answer,
      ask: T(`Sistem $P = \\frac{${k}}{${tau}s+1}$ diberi pengendali $C = ${C}$. Berapa konstanta waktu loop tertutupnya?`, `The plant $P = \\frac{${k}}{${tau}s+1}$ gets a controller $C = ${C}$. What is the closed-loop time constant?`),
      steps: [`$1 + PC = 0 \\Rightarrow ${tau}s + 1 + ${f(k * C)} = 0$`, `$\\tau = \\frac{${tau}}{${f(1 + k * C)}} = ${f(answer)}$ s`] };
  }),
  problem('ko-tangki', 'ko-model', 'ko-linearisasi', T('Linearisasi tangki', 'Linearising a tank'), (rng) => {
    const A = int(rng, 1, 8) / 2; const c = int(rng, 2, 9) / 100; const h = int(rng, 4, 40) / 10; const answer = (2 * A * sqrt(h)) / c;
    return { given: { A, c, h }, unit: 's', answer,
      ask: T(`Tangki memenuhi $${A}\\dot h = q - ${c}\\sqrt h$ (SI). Berapa konstanta waktu model linearnya di sekitar $h_0 = ${h}$ m?`, `A tank obeys $${A}\\dot h = q - ${c}\\sqrt h$ (SI). What is the time constant of its linear model around $h_0 = ${h}$ m?`),
      steps: [`$\\frac{d}{dh}\\left(${c}\\sqrt h\\right) = \\frac{${c}}{2\\sqrt{${h}}} = ${f(c / 2 / sqrt(h))}$`, `$\\tau = \\frac{${A}}{${f(c / 2 / sqrt(h))}} = ${f(answer)}$ s`] };
  }),
  problem('ko-langkah', 'ko-model', 'ko-orde-satu', T('Berapa langkah lagi?', 'How many more steps?'), (rng) => {
    const Ts = pick(rng, [5, 10, 20, 50]); let k; let n; const p = pick(rng, [1, 2, 5]);
    do { k = int(rng, 2, 36) / 20; n = log(p / 100) / log(abs(1 - k)); } while (abs(k - 1) < 0.02 || abs(n - Math.round(n)) < 0.02);
    const K = (k * 1000) / Ts; const answer = ceil(n);
    return { given: { K, Ts, p }, tol: 0, unit: '', answer,
      ask: T(`$h[n+1] = h[n] + TK(r - h[n])$ dengan $T = ${Ts}$ ms dan $K = ${f(K)}$ /s. Setelah berapa langkah besar galatnya pertama kali di bawah ${p}% dari galat awal?`, `$h[n+1] = h[n] + TK(r - h[n])$ with $T = ${Ts}$ ms and $K = ${f(K)}$ /s. After how many steps is the size of the error first below ${p}% of the initial error?`),
      steps: [`$\\lambda = 1 - KT = ${f(1 - k)}$`, `$n > \\frac{\\ln ${p / 100}}{\\ln ${f(abs(1 - k))}} = ${f(n)}$`, `$n = ${answer}$`] };
  }),
  problem('ko-lonjakan', 'ko-model', 'ko-orde-dua', T('Lonjakan', 'Overshoot'), (rng) => {
    const a = int(rng, 4, 30); const z = int(rng, 15, 75) / 100; const K = Math.round((a / 2 / z) ** 2); const zeta = a / 2 / sqrt(K); const answer = 100 * exp((-PI * zeta) / sqrt(1 - zeta ** 2));
    return { given: { a, K }, unit: '%', answer,
      ask: T(`Loop $\\frac{${K}}{s(s+${a})}$ dengan umpan balik satu diberi tangga satuan. Berapa persen lonjakannya?`, `The loop $\\frac{${K}}{s(s+${a})}$ with unity feedback gets a unit step. What is the overshoot in percent?`),
      steps: [`$\\omega_n = \\sqrt{${K}} = ${f(sqrt(K))},\\quad \\zeta = \\frac{${a}}{2\\omega_n} = ${f(zeta)}$`, `$e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}} = ${f(answer)}\\%$`] };
  }),
  problem('ko-ramp-galat', 'ko-model', 'ko-galat', T('Galat saat mengejar', 'Error while chasing'), (rng) => {
    const [a, b] = [int(rng, 2, 9), int(rng, 10, 20)]; const K = int(rng, 10, 90) * 5; const v = int(rng, 1, 12) / 2; const max = (a + b) * a * b; if (K >= max * 0.8) return CONTROL_PROBLEMS.find((p) => p.id === 'ko-ramp-galat').make(rng);
    const answer = (v * a * b) / K;
    return { given: { a, b, K, v }, unit: '', answer,
      ask: T(`$L = \\frac{${K}}{s(s+${a})(s+${b})}$ mengejar sasaran yang bergerak ${v}°/s. Berapa derajat ia tertinggal setelah lama? (Cek dulu bahwa loopnya stabil.)`, `$L = \\frac{${K}}{s(s+${a})(s+${b})}$ chases a target moving at ${v}°/s. By how many degrees does it lag after a long time? (First check that the loop is stable.)`),
      steps: [T(`Stabil: $${K} < ${a + b}\\cdot${a * b} = ${max}$.`, `Stable: $${K} < ${a + b}\\cdot${a * b} = ${max}$.`), `$K_v = \\frac{${K}}{${a * b}} = ${f(K / a / b)}$`, `$e = \\frac{${v}}{K_v} = ${f(answer)}°$`] };
  }),
  problem('ko-pid-kutub', 'ko-model', 'ko-pid', T('PID dari letak kutub', 'A PID from pole positions'), (rng) => {
    const b = int(rng, 5, 40) * 10; const a = int(rng, 1, 15); const c = int(rng, 6, 30); const z = pick(rng, [0.5, 0.6, 0.7, 0.8]); const w = int(rng, 6, 30); const answer = (w * w + 2 * z * w * c) / b;
    return { given: { b, a, c, z, w }, unit: '', answer,
      ask: T(`Motor $\\frac{${b}}{s(s+${a})}$ dikendalikan PID ideal. Kutub yang diminta: $-${c}$ dan pasangan dengan $\\zeta = ${z}$, $\\omega_n = ${w}$ rad/s. Berapa $K_p$?`, `The motor $\\frac{${b}}{s(s+${a})}$ gets an ideal PID. Desired poles: $-${c}$ and a pair with $\\zeta = ${z}$, $\\omega_n = ${w}$ rad/s. What is $K_p$?`),
      steps: [`$s^3 + (${a} + ${b}K_d)s^2 + ${b}K_ps + ${b}K_i = (s+${c})(s^2 + ${f(2 * z * w)}s + ${w * w})$`, `$${b}K_p = ${w * w} + ${c}\\cdot${f(2 * z * w)} = ${f(answer * b)}$`, `$K_p = ${f(answer)}$`] };
  }),
  problem('ko-routh-batas', 'ko-loop', 'ko-routh', T('Batas kestabilan', 'The stability limit'), (rng) => {
    const [a, b, c] = [int(rng, 1, 5), int(rng, 1, 9), int(rng, 1, 12)]; const [p, q, s] = [a + b + c, a * b + b * c + c * a, a * b * c]; const answer = p * q - s;
    return { given: { a, b, c }, tol: 0, unit: '', answer,
      ask: T(`$L = \\frac{K}{(s+${a})(s+${b})(s+${c})}$ dengan umpan balik satu. Di $K$ berapa loopnya tepat berayun?`, `$L = \\frac{K}{(s+${a})(s+${b})(s+${c})}$ with unity feedback. At which $K$ does the loop just oscillate?`),
      steps: [`$s^3 + ${p}s^2 + ${q}s + ${s} + K$`, `$${p}\\cdot${q} = ${s} + K$`, `$K = ${answer}$`] };
  }),
  problem('ko-pisah', 'ko-loop', 'ko-root-locus', T('Titik pisah', 'The breakaway point'), (rng) => {
    const a = int(rng, 1, 8); const b = a + int(rng, 1, 12); const answer = (-(a + b) + sqrt((a + b) ** 2 - 3 * a * b)) / 3;
    return { given: { a, b }, unit: '', answer,
      ask: T(`Di mana root locus $\\frac{K}{s(s+${a})(s+${b})}$, $K > 0$, meninggalkan sumbu real?`, `Where does the root locus of $\\frac{K}{s(s+${a})(s+${b})}$, $K > 0$, leave the real axis?`),
      steps: [`$\\frac{d}{ds}\\left(s^3 + ${a + b}s^2 + ${a * b}s\\right) = 3s^2 + ${2 * (a + b)}s + ${a * b} = 0$`, T(`Pilih akar di antara $-${a}$ dan 0.`, `Take the root between $-${a}$ and 0.`), `$s = ${f(answer)}$`] };
  }),
  problem('ko-nyquist-atas', 'ko-loop', 'ko-nyquist', T('Sistem nggak stabil dan aktuatornya', 'An unstable plant and its actuator'), (rng) => {
    const p = int(rng, 1, 5); const q = p + int(rng, 3, 12); let c = 10 * int(rng, 2, 12); while (c * (q - p) <= 1.2 * p * q) c += 10; const b = int(rng, 1, 10);
    const [a2, a1] = [c + q - p, c * (q - p) - p * q]; const answer = (a1 * a2 + c * p * q) / (b * c);
    return { given: { p, q, c, b }, unit: '', answer,
      ask: T(`$L = K\\cdot\\frac{${b}}{(s-${p})(s+${q})}\\cdot\\frac{${c}}{s+${c}}$. Berapa $K$ terbesar yang stabil?`, `$L = K\\cdot\\frac{${b}}{(s-${p})(s+${q})}\\cdot\\frac{${c}}{s+${c}}$. What is the largest stable $K$?`),
      steps: [`$s^3 + ${a2}s^2 + ${a1}s + ${b * c}K - ${c * p * q}$`, `$${a2}\\cdot${a1} = ${b * c}K - ${c * p * q}$`, `$K = ${f(answer)}$`, T(`(Dan $K$ harus di atas $\\frac{${p * q}}{${b}}$.)`, `(And $K$ must exceed $\\frac{${p * q}}{${b}}$.)`)] };
  }),
  problem('ko-margin-tunda', 'ko-loop', 'ko-margin', T('Margin tunda', 'Delay margin'), (rng) => {
    const K = int(rng, 2, 40); const tau = int(rng, 2, 40) / 100; const w = sqrt((-1 + sqrt(1 + 4 * tau ** 2 * K ** 2)) / 2) / tau; const pm = PI / 2 - atan(w * tau); const answer = pm / w;
    return { given: { K, tau }, unit: 's', answer,
      ask: T(`Berapa tunda tambahan yang membuat $L = \\frac{${K}}{s(${tau}s+1)}$ nggak stabil?`, `Which extra delay makes $L = \\frac{${K}}{s(${tau}s+1)}$ unstable?`),
      steps: [`$\\omega_c^2(1 + ${f(tau ** 2)}\\omega_c^2) = ${K * K} \\Rightarrow \\omega_c = ${f(w)}$ rad/s`, `$\\phi_m = 90° - \\arctan(${tau}\\omega_c) = ${f((pm * 180) / PI)}° = ${f(pm)}$ rad`, `$\\frac{\\phi_m}{\\omega_c} = ${f(answer)}$ s`] };
  }),
  problem('ko-lead-rancang', 'ko-loop', 'ko-kompensasi', T('Merancang lead', 'Designing a lead'), (rng) => {
    const m = int(rng, 6, 12) * 5; const w = int(rng, 2, 40); const M = int(rng, 1, 8) / 2; const s = sin((m * PI) / 180); const al = (1 + s) / (1 - s); const answer = M * w * w * sqrt(al);
    return { given: { m, w, M }, unit: '', answer,
      ask: T(`Massa $P = \\frac{1}{${M}s^2}$ dikendalikan $K\\frac{\\alpha Ts+1}{Ts+1}$ dengan $\\omega_c = ${w}$ rad/s dan margin fase ${m}°, puncak fase di $\\omega_c$. Berapa penguatan frekuensi tinggi $K\\alpha$?`, `The mass $P = \\frac{1}{${M}s^2}$ gets $K\\frac{\\alpha Ts+1}{Ts+1}$ with $\\omega_c = ${w}$ rad/s and a phase margin of ${m}°, its phase peak at $\\omega_c$. What is the high-frequency gain $K\\alpha$?`),
      steps: [`$\\alpha = \\frac{1+\\sin${m}°}{1-\\sin${m}°} = ${f(al)}$`, `$K\\sqrt\\alpha = ${M}\\omega_c^2 = ${f(M * w * w)}$`, `$K\\alpha = ${f(M * w * w)}\\sqrt{${f(al)}} = ${f(answer)}$`] };
  }),
  problem('ko-eksponensial', 'ko-keadaan', 'ko-ruang-keadaan', T('Keadaan setelah t detik', 'The state after t seconds'), (rng) => {
    const a = int(rng, 1, 4); const b = a + int(rng, 1, 5); const t = int(rng, 1, 10) / 10; const v = int(rng, 1, 9); const answer = (v * (exp(-a * t) - exp(-b * t))) / (b - a);
    return { given: { a, b, t, v }, unit: '', answer,
      ask: T(`$\\dot x = \\begin{pmatrix}0&1\\\\-${a * b}&-${a + b}\\end{pmatrix}x$ dengan $x(0) = (0, ${v})$. Berapa $x_1(${t})$?`, `$\\dot x = \\begin{pmatrix}0&1\\\\-${a * b}&-${a + b}\\end{pmatrix}x$ with $x(0) = (0, ${v})$. What is $x_1(${t})$?`),
      steps: [T(`Nilai eigennya $-${a}$ dan $-${b}$.`, `The eigenvalues are $-${a}$ and $-${b}$.`), `$x_1 = \\frac{${v}}{${b - a}}\\left(e^{-${a}t} - e^{-${b}t}\\right)$`, `$x_1(${t}) = ${f(answer)}$`] };
  }),
  problem('ko-penempatan', 'ko-keadaan', 'ko-umpan-keadaan', T('Usaha di awal', 'The effort at the start'), (rng) => {
    const g = int(rng, 2, 30); const d = int(rng, 0, 5); const w = int(rng, 3, 12); const z = pick(rng, [0.5, 0.6, 0.7, 0.8, 1]); const x = int(rng, 1, 9) / 100; const v = (pick(rng, [-1, 1]) * int(rng, 1, 9)) / 100;
    const k1 = g + w * w; const k2 = 2 * z * w - d; const answer = -k1 * x - k2 * v; if (abs(answer) < 0.05) return CONTROL_PROBLEMS.find((p) => p.id === 'ko-penempatan').make(rng);
    return { given: { g, d, w, z, x, v }, unit: '', answer,
      ask: T(`$\\ddot x = ${g}x ${d ? `- ${d}\\dot x ` : ''}+ u$ diberi $u = -k_1x - k_2\\dot x$ supaya $\\omega_n = ${w}$ rad/s dan $\\zeta = ${z}$. Berapa $u(0)$ kalau $x(0) = ${x}$ dan $\\dot x(0) = ${v}$?`, `$\\ddot x = ${g}x ${d ? `- ${d}\\dot x ` : ''}+ u$ gets $u = -k_1x - k_2\\dot x$ for $\\omega_n = ${w}$ rad/s and $\\zeta = ${z}$. What is $u(0)$ if $x(0) = ${x}$ and $\\dot x(0) = ${v}$?`),
      steps: [`$k_1 = ${g} + ${w * w} = ${k1}$`, `$k_2 = ${f(2 * z * w)} - ${d} = ${f(k2)}$`, `$u(0) = -${k1}\\cdot${x} - ${f(k2)}\\cdot(${v}) = ${f(answer)}$`] };
  }),
  problem('ko-lqr-skalar', 'ko-keadaan', 'ko-lqr', T('LQR satu keadaan', 'A one-state LQR'), (rng) => {
    const a = (pick(rng, [-1, 1]) * int(rng, 1, 12)) / 2; const b = int(rng, 1, 4); const q = int(rng, 1, 60); const rr = int(rng, 1, 5); const root = sqrt(a * a + (b * b * q) / rr); const answer = (a + root) / b;
    return { given: { a, b, q, r: rr }, unit: '', answer,
      ask: T(`$\\dot x = ${a}x + ${b}u$ dengan biaya $\\int_0^\\infty(${q}x^2 + ${rr}u^2)dt$. Berapa penguatan optimal $K$?`, `$\\dot x = ${a}x + ${b}u$ with cost $\\int_0^\\infty(${q}x^2 + ${rr}u^2)dt$. What is the optimal gain $K$?`),
      steps: [T(`Kutub optimalnya $-\\sqrt{a^2 + \\frac{b^2q}{r}} = -${f(root)}$.`, `The optimal pole is $-\\sqrt{a^2 + \\frac{b^2q}{r}} = -${f(root)}$.`), `$${a} - ${b}K = -${f(root)}$`, `$K = ${f(answer)}$`] };
  }),
  problem('ko-pengamat-l', 'ko-keadaan', 'ko-pengamat', T('Penguatan pengamat', 'Observer gains'), (rng) => {
    const d = int(rng, 1, 9); const p = int(rng, 6, 30); const l1 = 2 * p - d; const answer = p * p - d * l1;
    return { given: { d, p }, tol: 0, unit: '', answer,
      ask: T(`$\\dot p = v$, $\\dot v = -${d}v + u$, posisi $p$ diukur. Berapa $l_2$ (di persamaan $\\hat v$) supaya kedua kutub pengamatnya di $-${p}$?`, `$\\dot p = v$, $\\dot v = -${d}v + u$, the position $p$ is measured. Which $l_2$ (in the equation of $\\hat v$) puts both observer poles at $-${p}$?`),
      steps: [`$s^2 + (l_1 + ${d})s + ${d}l_1 + l_2 = (s+${p})^2$`, `$l_1 = ${2 * p} - ${d} = ${l1}$`, `$l_2 = ${p * p} - ${d}\\cdot${l1} = ${answer}$`] };
  }),
  problem('ko-termostat', 'ko-nyata', 'ko-deskripsi', T('Periode termostat', 'The period of a thermostat'), (rng) => {
    const tau = int(rng, 5, 60); const room = int(rng, 10, 28); const hot = room + int(rng, 30, 90); const h = int(rng, 1, 4); const set = room + int(rng, 10, 20); const [lo, hi] = [set - h, set + h];
    const [up, down] = [tau * log((hot - lo) / (hot - hi)), tau * log((hi - room) / (lo - room))]; const answer = up + down;
    return { given: { tau, room, hot, lo, hi }, unit: '', answer,
      ask: T(`Oven berkonstanta waktu ${tau} menit menuju ${hot} °C saat pemanas menyala dan ${room} °C saat mati. Termostat menyala di ${lo} °C dan mati di ${hi} °C. Berapa menit satu siklusnya?`, `An oven with a time constant of ${tau} minutes heads for ${hot} °C with the heater on and ${room} °C with it off. The thermostat turns on at ${lo} °C and off at ${hi} °C. How many minutes is one cycle?`),
      steps: [T(`Naik: $${tau}\\ln\\frac{${hot - lo}}{${hot - hi}} = ${f(up)}$ menit`, `Up: $${tau}\\ln\\frac{${hot - lo}}{${hot - hi}} = ${f(up)}$ minutes`), T(`Turun: $${tau}\\ln\\frac{${hi - room}}{${lo - room}} = ${f(down)}$ menit`, `Down: $${tau}\\ln\\frac{${hi - room}}{${lo - room}} = ${f(down)}$ minutes`), T(`Jumlahnya ${f(answer)} menit.`, `Together ${f(answer)} minutes.`)] };
  }),
  problem('ko-tersampel-batas', 'ko-nyata', 'ko-tunda', T('Batas loop tersampel', 'The limit of a sampled loop'), (rng) => {
    const a = int(rng, 1, 20); const x = int(rng, 2, 15) / 10; const Ts = x / a; const Tm = Number((Ts * 1000).toPrecision(3)); const y = (a * Tm) / 1000; const D = exp(-y); const answer = (a * a * (1 - D)) / (1 - D - y * D);
    return { given: { a, Ts: Tm / 1000 }, unit: '', answer,
      ask: T(`$P = \\frac{1}{s(s+${a})}$ dengan $u = K(r - y)$, penahan orde nol, $T = ${f(Tm)}$ ms, tanpa waktu hitung. Berapa $K$ terbesar yang stabil?`, `$P = \\frac{1}{s(s+${a})}$ with $u = K(r - y)$, a zero-order hold, $T = ${f(Tm)}$ ms, no computing time. What is the largest stable $K$?`),
      steps: [`$E = e^{-${f(y)}} = ${f(D)}$`, `$c = E + \\frac{K}{${a * a}}\\left(1 - E - ${f(y)}E\\right) = 1$`, `$K = \\frac{${a * a}\\cdot${f(1 - D)}}{${f(1 - D - y * D)}} = ${f(answer)}$`] };
  }),
];
