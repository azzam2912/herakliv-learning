// Practice problems with random numbers for the multivariable calculus lessons, one per lesson; format in ../signals/problems.js.
// tests/multivariable.test.js works out every answer another way.
const { PI, abs, hypot, log, sqrt } = Math;
const int = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, xs) => xs[int(rng, 0, xs.length - 1)];
const f = (x, d = 4) => String(Number(x.toPrecision(d)));
const T = (id, en = id) => ({ id, en });
const c1 = (k) => (k === 1 ? '' : k === -1 ? '-' : String(k)); // a coefficient in front of a letter
const plus = (k, x = '') => `${k < 0 ? '-' : '+'}${x && abs(k) === 1 ? '' : abs(k)}${x}`;
const V = (v) => `(${v.join(',')})`;
const minus = (a, b) => a.map((x, i) => x - b[i]);
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const cross = ([a, b, c], [p, q, r]) => [b * r - c * q, c * p - a * r, a * q - b * p];

export const MULTI_PROBLEMS = [
  {
    id: 'jarak-ke-bidang', level: 'mv-vektor', lesson: 'mv-vektor', title: T('Titik ke bidang', 'A point to a plane'),
    make(rng) {
      const p = () => [int(rng, -3, 4), int(rng, -3, 4), int(rng, -3, 4)]; const [A, B, C, P] = [p(), p(), p(), p()];
      const n = cross(minus(B, A), minus(C, A)); const t = abs(dot(n, minus(P, A))); if (!t || dot(n, n) < 5) return this.make(rng);
      const answer = t / sqrt(dot(n, n));
      return {
        given: { A, B, C, P }, unit: '', answer,
        ask: T(`Berapa jarak titik $P${V(P)}$ ke bidang lewat $A${V(A)}$, $B${V(B)}$, $C${V(C)}$?`, `How far is $P${V(P)}$ from the plane through $A${V(A)}$, $B${V(B)}$ and $C${V(C)}$?`),
        steps: [`$\\vec n = \\vec{AB}\\times\\vec{AC} = ${V(minus(B, A))}\\times${V(minus(C, A))} = ${V(n)}$`, `$|\\vec n\\cdot\\vec{AP}| = ${t},\\quad |\\vec n| = \\sqrt{${dot(n, n)}}$`, `$d = \\frac{${t}}{${f(sqrt(dot(n, n)))}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'garis-potong', level: 'mv-vektor', lesson: 'mv-bidang', title: T('Titik asal ke garis potong', 'The origin to a line of intersection'),
    make(rng) {
      const p = () => [int(rng, -3, 3), int(rng, -3, 3), int(rng, 1, 3)]; const [n, m] = [p(), p()]; const [d, e] = [int(rng, 1, 9), int(rng, 1, 9)];
      const [a, b, c] = [dot(n, n), dot(n, m), dot(m, m)]; const D = a * c - b * b; if (D < 3) return this.make(rng);
      const [s, t] = [(d * c - e * b) / D, (e * a - d * b) / D]; const answer = sqrt(s * d + t * e);
      const plane = ([x, y, z], k) => `${V([x, y, z])}\\cdot\\vec r = ${k}`;
      return {
        given: { n, m, d, e }, unit: '', answer,
        ask: T(`Bidang $${plane(n, d)}$ dan $${plane(m, e)}$ berpotongan di satu garis. Seberapa jauh garis itu dari titik asal?`, `The planes $${plane(n, d)}$ and $${plane(m, e)}$ meet in a line. How far is that line from the origin?`),
        steps: [T('Titik terdekatnya tegak lurus arah garis, jadi $\\vec r = s\\vec n_1+t\\vec n_2$.', 'The closest point is perpendicular to the line, so $\\vec r = s\\vec n_1+t\\vec n_2$.'), `$${a}s ${plus(b)}t = ${d},\\quad ${b}s ${plus(c)}t = ${e} \\Rightarrow s = ${f(s)},\\ t = ${f(t)}$`, `$|\\vec r|^2 = \\vec r\\cdot(s\\vec n_1+t\\vec n_2) = ${d}s+${e}t,\\quad |\\vec r| = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'kelengkungan-kurva', level: 'mv-vektor', lesson: 'mv-kurva', title: T('Jari-jari kelengkungan', 'Radius of curvature'),
    make(rng) {
      const [a, b, t] = [int(rng, 1, 4), int(rng, 1, 3), pick(rng, [-2, -1, 1, 2])]; const v = [1, 2 * a * t, 3 * b * t * t]; const w = [0, 2 * a, 6 * b * t]; const n = cross(v, w); const answer = dot(v, v) ** 1.5 / sqrt(dot(n, n));
      return {
        given: { a, b, t }, unit: '', answer,
        ask: T(`Berapa jari-jari kelengkungan $\\vec r(t) = (t,\\ ${c1(a)}t^2,\\ ${c1(b)}t^3)$ di $t = ${t}$?`, `What is the radius of curvature of $\\vec r(t) = (t,\\ ${c1(a)}t^2,\\ ${c1(b)}t^3)$ at $t = ${t}$?`),
        steps: [`$\\vec v = ${V(v)},\\quad \\vec a = ${V(w)}$`, `$\\vec v\\times\\vec a = ${V(n)}$`, `$R = \\frac{v^3}{|\\vec v\\times\\vec a|} = \\frac{${dot(v, v)}^{3/2}}{\\sqrt{${dot(n, n)}}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'toleransi-pembagi', level: 'mv-turunan', lesson: 'mv-parsial', title: T('Toleransi pembagi tegangan', 'Tolerance of a voltage divider'),
    make(rng) {
      const [R, S] = [int(rng, 1, 20), int(rng, 1, 20)]; const [p, q] = [pick(rng, [1, 2, 5]), pick(rng, [1, 2, 5])]; const share = R / (R + S); const answer = share * (p + q);
      return {
        given: { R, S, p, q }, unit: '', answer,
        ask: T(`Pembagi tegangan $V = V_s\\frac{R_2}{R_1+R_2}$ dengan $R_1 = ${R}$ kΩ (toleransi ${p}%) dan $R_2 = ${S}$ kΩ (toleransi ${q}%). Dengan hampiran linear, berapa persen galat terburuk $V$?`, `A divider $V = V_s\\frac{R_2}{R_1+R_2}$ has $R_1 = ${R}$ kΩ (${p}% tolerance) and $R_2 = ${S}$ kΩ (${q}% tolerance). In the linear approximation, what is the worst error of $V$ in percent?`),
        steps: [`$\\ln V = \\ln R_2-\\ln(R_1+R_2)+\\ln V_s \\Rightarrow \\frac{dV}{V} = \\frac{R_1}{R_1+R_2}\\left(\\frac{dR_2}{R_2}-\\frac{dR_1}{R_1}\\right)$`, T(`Terburuk kalau kedua galat berlawanan: $\\frac{${R}}{${R + S}}(${p}+${q}) = ${f(answer)}$ persen.`, `Worst when the errors have opposite signs: $\\frac{${R}}{${R + S}}(${p}+${q}) = ${f(answer)}$ percent.`)],
      };
    },
  },
  {
    id: 'garis-regresi', level: 'mv-turunan', lesson: 'mv-ekstrem', title: T('Garis paling cocok', 'The line of best fit'),
    make(rng) {
      const m = int(rng, -3, 3); const y = [0, 1, 2, 3, 4].map((x) => m * x + int(rng, -2, 6)); const mean = y.reduce((a, b) => a + b) / 5; const top = y.reduce((s, v, x) => s + (x - 2) * v, 0); const answer = mean - (2 * top) / 10 + (6 * top) / 10;
      return {
        given: { y }, unit: '', answer,
        ask: T(`Pengukuran di $x = 0,1,2,3,4$ memberi $y = ${y.join(',\\ ')}$. Cocokkan garis dengan kuadrat terkecil. Berapa perkiraannya di $x = 6$?`, `Measurements at $x = 0,1,2,3,4$ give $y = ${y.join(',\\ ')}$. Fit a line by least squares. What does it predict at $x = 6$?`),
        steps: [`$\\bar x = 2,\\quad \\bar y = ${f(mean)}$`, `$m = \\frac{\\sum(x-\\bar x)y}{\\sum(x-\\bar x)^2} = \\frac{${top}}{10} = ${f(top / 10)}$`, `$y(6) = ${f(mean)} ${plus(top / 10)}\\cdot(6-2) = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'turunan-berarah', level: 'mv-turunan', lesson: 'mv-gradien', title: T('Turunan ke satu arah', 'A directional derivative'),
    make(rng) {
      const [a, b, c] = [int(rng, 1, 5), int(rng, -4, 4), int(rng, 1, 5)]; const [x, y] = [int(rng, -3, 3), int(rng, -3, 3)]; const [p, q] = pick(rng, [[3, 4], [4, -3], [-3, 4], [5, 12], [-12, 5], [8, 15], [1, 1], [1, -2]]);
      const g = [2 * a * x + b * y, b * x + 2 * c * y]; const answer = (g[0] * p + g[1] * q) / hypot(p, q); if (!b || !answer) return this.make(rng);
      return {
        given: { a, b, c, x, y, p, q }, unit: '', answer,
        ask: T(`$f = ${c1(a)}x^2 ${plus(b, 'xy')} ${plus(c, 'y^2')}$. Berapa laju perubahan $f$ di $(${x},${y})$ ke arah $(${p},${q})$?`, `$f = ${c1(a)}x^2 ${plus(b, 'xy')} ${plus(c, 'y^2')}$. How fast does $f$ change at $(${x},${y})$ in the direction $(${p},${q})$?`),
        steps: [`$\\nabla f = (${2 * a}x ${plus(b, 'y')},\\ ${c1(b)}x ${plus(2 * c, 'y')}) = (${g.join(',')})$`, T(`Arah satuan: $\\frac{(${p},${q})}{${f(hypot(p, q))}}$. Jangan lupa membaginya.`, `The unit direction: $\\frac{(${p},${q})}{${f(hypot(p, q))}}$. Do not forget to divide.`), `$D_{\\hat u}f = \\frac{${g[0] * p + g[1] * q}}{${f(hypot(p, q))}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'maks-di-elips', level: 'mv-turunan', lesson: 'mv-lagrange', title: T('Terbesar di sebuah elips', 'The largest on an ellipse'),
    make(rng) {
      const [a, b, p, q] = [int(rng, 1, 7), int(rng, 1, 7), int(rng, 1, 5), int(rng, 1, 5)]; const answer = hypot(a * p, b * q);
      const under = (v, k) => (k === 1 ? `${v}^2` : `\\frac{${v}^2}{${k * k}}`);
      return {
        given: { a, b, p, q }, unit: '', answer,
        ask: T(`Berapa nilai terbesar $${c1(a)}x ${plus(b, 'y')}$ di $${under('x', p)}+${under('y', q)} = 1$?`, `What is the largest value of $${c1(a)}x ${plus(b, 'y')}$ on $${under('x', p)}+${under('y', q)} = 1$?`),
        steps: [`$${a} = \\frac{2\\lambda x}{${p * p}},\\quad ${b} = \\frac{2\\lambda y}{${q * q}} \\Rightarrow x = \\frac{${a * p * p}}{2\\lambda},\\ y = \\frac{${b * q * q}}{2\\lambda}$`, T(`Masukkan ke elipsnya: $4\\lambda^2 = ${a * a * p * p}+${b * b * q * q}$.`, `Put it into the ellipse: $4\\lambda^2 = ${a * a * p * p}+${b * b * q * q}$.`), `$f = \\frac{${a * a * p * p + b * b * q * q}}{2\\lambda} = \\sqrt{${a * a * p * p + b * b * q * q}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'daerah-hiperbola', level: 'mv-luas', lesson: 'mv-lipat', title: T('Di antara hiperbola dan garis', 'Between hyperbolas and lines'),
    make(rng) {
      const p = int(rng, 1, 5); const q = p + int(rng, 1, 5); const m = int(rng, 1, 3); const n = m + int(rng, 1, 5); const answer = ((q * q - p * p) / 4) * log(n / m);
      return {
        given: { p, q, m, n }, unit: '', answer,
        ask: T(`Hitung $\\iint_R xy\\,dA$ untuk $R$ di kuadran pertama di antara $xy = ${p}$, $xy = ${q}$, $y = ${c1(m)}x$, dan $y = ${n}x$.`, `Compute $\\iint_R xy\\,dA$ for $R$ in the first quadrant between $xy = ${p}$, $xy = ${q}$, $y = ${c1(m)}x$ and $y = ${n}x$.`),
        steps: [T('Ambil $u = xy$, $v = \\frac yx$. Jacobiannya $\\frac{\\partial(u,v)}{\\partial(x,y)} = 2v$, jadi $dA = \\frac{du\\,dv}{2v}$.', 'Take $u = xy$, $v = \\frac yx$. The Jacobian is $\\frac{\\partial(u,v)}{\\partial(x,y)} = 2v$, so $dA = \\frac{du\\,dv}{2v}$.'), `$\\int_{${p}}^{${q}}u\\,du\\int_{${m}}^{${n}}\\frac{dv}{2v} = \\frac{${q * q}-${p * p}}{4}\\ln\\frac{${n}}{${m}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'cari-potensial', level: 'mv-luas', lesson: 'mv-garis', title: T('Kerja lewat potensial', 'Work through a potential'),
    make(rng) {
      const [a, b, c] = [int(rng, 1, 5), int(rng, -5, 5), int(rng, 1, 4)]; const [x, y] = [int(rng, 1, 4), int(rng, -3, 3)]; const answer = a * x * x * y + b * x + c * y ** 3; if (!b || !y || !answer) return this.make(rng);
      return {
        given: { a, b, c, x, y }, tol: 0, unit: '', answer,
        ask: T(`Berapa kerja $\\vec F = (${2 * a}xy ${plus(b)},\\ ${c1(a)}x^2 ${plus(3 * c, 'y^2')})$ dari $(0,0)$ ke $(${x},${y})$?`, `What is the work of $\\vec F = (${2 * a}xy ${plus(b)},\\ ${c1(a)}x^2 ${plus(3 * c, 'y^2')})$ from $(0,0)$ to $(${x},${y})$?`),
        steps: [T(`$M_y = ${2 * a}x = N_x$, jadi ada potensial dan jalannya nggak penting.`, `$M_y = ${2 * a}x = N_x$, so there is a potential and the path does not matter.`), `$f = ${c1(a)}x^2y ${plus(b, 'x')} ${plus(c, 'y^3')}$`, `$f(${x},${y})-f(0,0) = ${answer}$`],
      };
    },
  },
  {
    id: 'keliling-persegi', level: 'mv-luas', lesson: 'mv-green', title: T('Mengelilingi persegi panjang', 'Round a rectangle'),
    make(rng) {
      const [a, b, c] = [int(rng, -5, 5), int(rng, -5, 5), int(rng, 1, 5)]; const [p, q] = [int(rng, 1, 5), int(rng, 1, 5)]; const answer = (b - a) * p * q - (c * p * p * q) / 2; if (!a || !b || !answer) return this.make(rng);
      return {
        given: { a, b, c, p, q }, unit: '', answer,
        ask: T(`Hitung $\\oint(${c1(a)}y ${plus(c, 'xy')}+\\cos x)\\,dx+(${c1(b)}x+e^{y^2})\\,dy$ berlawanan arah jarum jam mengelilingi persegi panjang $0\\le x\\le${p}$, $0\\le y\\le${q}$.`, `Compute $\\oint(${c1(a)}y ${plus(c, 'xy')}+\\cos x)\\,dx+(${c1(b)}x+e^{y^2})\\,dy$ anticlockwise round the rectangle $0\\le x\\le${p}$, $0\\le y\\le${q}$.`),
        steps: [`$N_x-M_y = ${b}-(${a} ${plus(c, 'x')}) = ${b - a}-${c1(c)}x$`, `$\\int_0^{${q}}\\int_0^{${p}}(${b - a}-${c1(c)}x)\\,dx\\,dy = ${q}\\left(${(b - a) * p}-${f((c * p * p) / 2)}\\right) = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'muatan-bola', level: 'mv-medan', lesson: 'mv-lipat-tiga', title: T('Muatan di dalam bola', 'Charge inside a ball'),
    make(rng) {
      const [a, R] = [int(rng, 1, 9), int(rng, 1, 5)]; const n = int(rng, 1, 3); const answer = (4 * PI * a * R ** (n + 3)) / (n + 3);
      return {
        given: { a, R, n }, unit: '', answer,
        ask: T(`Bola berjari-jari ${R} cm punya rapat muatan $\\rho = ${c1(a)}r${n > 1 ? `^${n}` : ''}$ µC/cm³ ($r$ dalam cm). Berapa muatan totalnya (µC)?`, `A ball of radius ${R} cm has charge density $\\rho = ${c1(a)}r${n > 1 ? `^${n}` : ''}$ µC/cm³ ($r$ in cm). What is its total charge (µC)?`),
        steps: [T('Rapatnya hanya bergantung pada $r$, jadi iris jadi kulit bola: $dV = 4\\pi r^2dr$.', 'The density depends on $r$ alone, so slice into shells: $dV = 4\\pi r^2dr$.'), `$Q = 4\\pi\\cdot${a}\\int_0^{${R}}r^{${n + 2}}dr = \\frac{4\\pi\\cdot${a}\\cdot${R}^{${n + 3}}}{${n + 3}} = ${f(answer)}$`],
      };
    },
  },
  {
    id: 'fluks-balok', level: 'mv-medan', lesson: 'mv-divergensi', title: T('Fluks keluar dari balok', 'Flux out of a box'),
    make(rng) {
      const [a, b, c] = [int(rng, 1, 4), int(rng, -4, 4), int(rng, -5, 5)]; const [p, q, s] = [int(rng, 1, 4), int(rng, 1, 4), int(rng, 1, 4)]; const answer = p * q * s * (a * p + b * q + c); if (!b || !c || !answer) return this.make(rng);
      return {
        given: { a, b, c, p, q, s }, tol: 0, unit: '', answer,
        ask: T(`Berapa fluks $\\vec F = (${c1(a)}x^2+yz,\\ ${c1(b)}y^2+xz,\\ ${c1(c)}z+xy)$ keluar dari balok $0\\le x\\le${p}$, $0\\le y\\le${q}$, $0\\le z\\le${s}$?`, `What is the flux of $\\vec F = (${c1(a)}x^2+yz,\\ ${c1(b)}y^2+xz,\\ ${c1(c)}z+xy)$ out of the box $0\\le x\\le${p}$, $0\\le y\\le${q}$, $0\\le z\\le${s}$?`),
        steps: [`$\\nabla\\cdot\\vec F = ${2 * a}x ${plus(2 * b, 'y')} ${plus(c)}$`, T(`Rata-ratanya di balok ada di tengahnya: $${a * p} ${plus(b * q)} ${plus(c)} = ${a * p + b * q + c}$.`, `Its average over the box is its value at the middle: $${a * p} ${plus(b * q)} ${plus(c)} = ${a * p + b * q + c}$.`), `$${p * q * s}\\cdot(${a * p + b * q + c}) = ${answer}$`],
      };
    },
  },
  {
    id: 'sirkulasi-segitiga', level: 'mv-medan', lesson: 'mv-stokes', title: T('Mengelilingi segitiga di ruang', 'Round a triangle in space'),
    make(rng) {
      const [a, b, c] = [int(rng, -4, 4), int(rng, -4, 4), int(rng, -4, 4)]; const [p, q, s] = [int(rng, 1, 5), int(rng, 1, 5), int(rng, 1, 5)]; const answer = -(b * q * s + c * p * s + a * p * q) / 2; if (!a || !b || !c || !answer) return this.make(rng);
      return {
        given: { a, b, c, p, q, s }, unit: '', answer,
        ask: T(`Berapa $\\oint\\vec F\\cdot d\\vec r$ untuk $\\vec F = (${c1(a)}y,\\ ${c1(b)}z,\\ ${c1(c)}x)$ mengelilingi segitiga $(${p},0,0)\\to(0,${q},0)\\to(0,0,${s})\\to(${p},0,0)$?`, `What is $\\oint\\vec F\\cdot d\\vec r$ for $\\vec F = (${c1(a)}y,\\ ${c1(b)}z,\\ ${c1(c)}x)$ round the triangle $(${p},0,0)\\to(0,${q},0)\\to(0,0,${s})\\to(${p},0,0)$?`),
        steps: [`$\\nabla\\times\\vec F = (${-b},${-c},${-a})$`, `$\\vec A = \\frac12(-${p},${q},0)\\times(-${p},0,${s}) = \\frac12(${q * s},${p * s},${p * q})$`, T(`Curl-nya konstan, jadi cukup dot product: $${f(answer)}$.`, `The curl is constant, so a dot product is enough: $${f(answer)}$.`)],
      };
    },
  },
];
