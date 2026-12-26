// Practice problems with random numbers for the Python lessons, one per lesson; format in ../signals/problems.js.
// tests/python.test.js works out every answer another way.
const { ceil, log2 } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });

export const PYTHON_PROBLEMS = [
  {
    id: 'langkah-bagi-dua', level: 'py-alat', lesson: 'py-fungsi', title: T('Berapa kali membagi dua', 'How many halvings'),
    make(rng) {
      const [L, k] = [int(rng, 3, 40), int(rng, 2, 12)]; const x = log2((L / 2) * 10 ** k); if (Math.abs(x - Math.round(x)) < 0.01) return this.make(rng); const answer = ceil(x);
      return {
        given: { L, k }, unit: '', answer, tol: 0,
        ask: T(`Akar dicari dengan bagi dua di selang selebar ${L}. Jawabannya titik tengah selang terakhir. Berapa langkah sampai galatnya pasti paling besar $10^{-${k}}$?`, `A root is found by bisection on an interval of width ${L}. The answer is the midpoint of the last interval. How many steps until the error is surely at most $10^{-${k}}$?`),
        steps: [`$\\frac{${L}}{2^{n+1}}\\le10^{-${k}}$`, `$n\\ge\\log_2\\left(${L / 2}\\cdot10^{${k}}\\right)=${f(x)}$`, T(`Bulatkan ke atas: ${answer}.`, `Round up: ${answer}.`)],
      };
    },
  },
  {
    id: 'ramal-waktu', level: 'py-alat', lesson: 'py-cari', title: T('Meramal waktu jalan', 'Predicting a running time'),
    make(rng) {
      const k = int(rng, 1, 3); const n = int(rng, 1, 9) * 100; const r = int(rng, 2, 4); const a = int(rng, 2, 90) / 100; const m = n * pick(rng, [5, 8, 10, 15, 20]); const b = Number((a * r ** k).toFixed(4)); const answer = a * (m / n) ** k;
      return {
        given: { n, r, a, b, m }, unit: 's', answer,
        ask: T(`Program butuh ${a} s untuk $n=${n}$ dan ${b} s untuk $n=${n * r}$, dan pertumbuhannya $n^k$. Berapa lama untuk $n=${m}$?`, `A program takes ${a} s for $n=${n}$ and ${b} s for $n=${n * r}$, and grows as $n^k$. How long for $n=${m}$?`),
        steps: [`$${r}^k=\\frac{${b}}{${a}}=${f(b / a)}\\Rightarrow k=${k}$`, `$${a}\\cdot\\left(\\frac{${m}}{${n}}\\right)^{${k}}=${f(answer)}\\ \\text{s}$`],
      };
    },
  },
  {
    id: 'alamat-array', level: 'py-alat', lesson: 'py-array', title: T('Alamat di memori', 'An address in memory'),
    make(rng) {
      const s = [int(rng, 2, 9), int(rng, 3, 20), int(rng, 2, 12)]; const at = s.map((n) => int(rng, 0, n - 1)); const size = pick(rng, [4, 8]); const answer = ((at[0] * s[1] + at[1]) * s[2] + at[2]) * size;
      return {
        given: { s, at, size }, unit: '', answer, tol: 0,
        ask: T(`Array ‹float${size * 8}› berbentuk $(${s.join(',')})$ disimpan dengan indeks terakhir paling rapat. Berapa bita dari awal letak ‹a[${at.join(', ')}]›?`, `A ‹float${size * 8}› array of shape $(${s.join(',')})$ is stored with the last index densest. How many bytes from the start is ‹a[${at.join(', ')}]›?`),
        steps: [T(`Langkah dalam angka: $${s[1]}\\cdot${s[2]}=${s[1] * s[2]}$, lalu ${s[2]}, lalu 1.`, `Strides in numbers: $${s[1]}\\cdot${s[2]}=${s[1] * s[2]}$, then ${s[2]}, then 1.`), `$${at[0]}\\cdot${s[1] * s[2]}+${at[1]}\\cdot${s[2]}+${at[2]}=${answer / size}$`, T(`Dikali ${size} bita: ${answer}.`, `Times ${size} bytes: ${answer}.`)],
      };
    },
  },
  {
    id: 'rc-euler', level: 'py-alat', lesson: 'py-simulasi', title: T('Euler pada rangkaian RC', 'Euler on an RC circuit'),
    make(rng) {
      const [V, R, C] = [int(rng, 2, 24), int(rng, 1, 20), int(rng, 1, 20)]; const q = int(rng, 1, 5) / 20; const h = Number((q * R * C).toFixed(3)); const n = int(rng, 3, 12); const answer = V * (1 - q) ** n;
      return {
        given: { V, R, C, h, n }, unit: 'V', answer,
        ask: T(`Kapasitor ${C} µF pada ${V} V dikosongkan lewat ${R} kΩ. Kamu memakai Euler maju dengan langkah ${h} ms. Berapa tegangan hasil **simulasi** setelah ${n} langkah?`, `A ${C} µF capacitor at ${V} V discharges through ${R} kΩ. You use forward Euler with a step of ${h} ms. What voltage does the **simulation** give after ${n} steps?`),
        steps: [`$\\frac h{RC}=\\frac{${h}}{${R * C}}=${q}$`, `$${V}\\cdot(1-${q})^{${n}}=${f(answer)}\\ \\text{V}$`, T(`Yang sebenarnya $${V}e^{-${f(q * n)}}=${f(V * Math.exp(-q * n))}$ V.`, `The truth is $${V}e^{-${f(q * n)}}=${f(V * Math.exp(-q * n))}$ V.`)],
      };
    },
  },
];
