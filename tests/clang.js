// Second calculations for the lessons on C and assembly: every bit pattern tried, a cache and a heap simulated,
// assembly run on a small machine with a clock, and the pebble robot walking its grid.
const { abs, floor, max, min } = Math;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const i8 = (x) => new Int8Array([x])[0];

/** Runs assembly text; five-stage clocks as in hdl/c/riscv.py: a wait after a load, two lost fetches per taken jump. */
const NAMES = 'zero ra sp gp tp t0 t1 t2 s0 s1 a0 a1 a2 a3 a4 a5 a6 a7 s2 s3 s4 s5 s6 s7 s8 s9 s10 s11 t3 t4 t5 t6'.split(' ');
const cpu = (text, args, mem = new Map()) => {
  const code = []; const labels = {};
  for (const line of text.split('·')) { const [label, rest] = line.includes(':') ? line.split(':') : [null, line]; if (label !== null) labels[label.trim()] = code.length; if (rest.trim()) code.push(rest.trim().replace(/[(),]/g, ' ').split(/\s+/)); }
  const x = Object.fromEntries(NAMES.map((n) => [n, 0])); x.sp = 1 << 16; x.ra = -1; args.forEach((v, i) => { x[`a${i}`] = v; });
  let [pc, done, clocks, memory, low, loaded] = [0, 0, 0, 0, x.sp, null];
  while (pc >= 0 && pc < code.length) {
    const [op, a, b, c] = code[pc]; let next = pc + 1; const reads = { sw: [a, c], lw: [c], li: [], j: [], call: [], ret: ['ra'], beqz: [a], bnez: [a], blt: [a, b] }[op] ?? [b, c];
    clocks += loaded && reads.includes(loaded) ? 2 : 1; loaded = null; done++;
    const at = () => x[c] + Number(b);
    if (op === 'li') x[a] = Number(b); else if (op === 'mv') x[a] = x[b]; else if (op === 'addi') x[a] = (x[b] + Number(c)) | 0;
    else if (op === 'add') x[a] = (x[b] + x[c]) | 0; else if (op === 'mul') x[a] = Math.imul(x[b], x[c]);
    else if (op === 'sw') { mem.set(at(), x[a]); memory++; } else if (op === 'lw') { x[a] = mem.get(at()) ?? 0; memory++; loaded = a; }
    else if (op === 'j') next = labels[a]; else if (op === 'call') { x.ra = pc + 1; next = labels[a]; } else if (op === 'ret') next = x.ra;
    else if (op === 'beqz') { if (!x[a]) next = labels[b]; } else if (op === 'bnez') { if (x[a]) next = labels[b]; } else if (op === 'blt') { if (x[a] < x[b]) next = labels[c]; } else throw new Error(op);
    if (next !== pc + 1 || op === 'j') clocks += 2;
    low = min(low, x.sp); pc = next;
  }
  return { x, done, clocks, memory, stack: (1 << 16) - low };
};
const FIB = 'fib: li t0, 2 · blt a0, t0, done · addi sp, sp, -16 · sw ra, 12(sp) · sw s0, 8(sp) · sw s1, 4(sp) · mv s0, a0 · addi a0, a0, -1 · call fib · mv s1, a0 · addi a0, s0, -2 · call fib · add a0, a0, s1 · lw ra, 12(sp) · lw s0, 8(sp) · lw s1, 4(sp) · addi sp, sp, 16 · done: ret';
const LOOP = 'li t0, 0 · li t1, 1 · loop: beqz a0, end · add t2, t0, t1 · mv t0, t1 · mv t1, t2 · addi a0, a0, -1 · j loop · end: mv a0, t0 · ret';
const DOT = 'loop: lw t0, 0(a0) · lw t1, 0(a1) · addi a0, a0, 4 · addi a1, a1, 4 · mul t0, t0, t1 · add a2, a2, t0 · addi a3, a3, -1 · bnez a3, loop';
const copy = (i) => [`lw t${i % 2 * 2 + 0}, ${4 * i}(a0)`, `lw t${i % 2 * 2 + 1}, ${4 * i}(a1)`];
const DOT4 = `loop: ${[0, 2].map((i) => [...copy(i), ...copy(i + 1), 'mul t0, t0, t1', 'mul t2, t2, t3', 'add a2, a2, t0', 'add a2, a2, t2'].join(' · ')).join(' · ')} · addi a0, a0, 16 · addi a1, a1, 16 · addi a3, a3, -4 · bnez a3, loop`;
const dot = (text, n) => { const mem = new Map(); let want = 0; for (let i = 0; i < n; i++) { mem.set(4 * i, i % 7); mem.set(1e6 + 4 * i, i % 5); want += (i % 7) * (i % 5); } const m = cpu(text, [0, 1e6, 0, n], mem); return m.x.a2 === want ? m.clocks : NaN; };
const fib = cpu(FIB, [10]);
const only = (m, v) => (m.x.a0 === 55 ? v : NaN);

/** Misses of a cache with 64 sets and 8 ways, least recently used, walking a matrix of doubles by columns or rows. */
const misses = (R, C, byColumn) => {
  const sets = range(64).map(() => []); let n = 0;
  const touch = (r, c) => { const b = floor(((r * C + c) * 8) / 64); const s = sets[b % 64]; const i = s.indexOf(b); if (i >= 0) s.splice(i, 1); else { n++; if (s.length === 8) s.shift(); } s.push(b); };
  if (byColumn) for (let c = 0; c < C; c++) for (let r = 0; r < R; r++) touch(r, c); else for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) touch(r, c);
  return n;
};
/** Places fields byte by byte, always at the first allowed address. */
const layout = (fields) => { let at = 0; for (const a of fields) { while (at % a) at++; at += a; } while (at % max(...fields)) at++; return at; };
const orders = (xs) => (xs.length ? xs.flatMap((x, i) => orders([...xs.slice(0, i), ...xs.slice(i + 1)]).map((o) => [x, ...o])) : [[]]);
/** The heap of hdl/c/heap.c as a list of [size, used]; merges on every return instead of while searching. */
const heap = () => {
  let list = [{ size: 1024, used: false }];
  const get = (n) => { const need = 8 + 8 * Math.ceil(n / 8); const i = list.findIndex((b) => !b.used && b.size >= need); if (i < 0) return null; const b = list[i]; const rest = b.size - need; if (rest >= 16) { b.size = need; list.splice(i + 1, 0, { size: rest, used: false }); } b.used = true; return b; };
  const put = (b) => { b.used = false; list = list.reduce((out, x) => { if (out.length && !out.at(-1).used && !x.used) out.at(-1).size += x.size; else out.push(x); return out; }, []); };
  return { get, put, free: () => sum(list.filter((b) => !b.used).map((b) => b.size)), largest: () => { let n = 0; while (list.some((b) => !b.used && b.size >= 8 + 8 * Math.ceil((n + 1) / 8))) n++; return n; } };
};
const story = () => { const h = heap(); const [, q, r] = [200, 60, 300, 40].map(h.get); h.put(q); h.put(r); return h; };
const crowd = () => { const h = heap(); const all = []; for (let b; (b = h.get(1)); ) all.push(b); return { h, all }; };

/** Walks the linked list as ‹insert› does and counts the comparisons, over every order of n values. */
const inserting = (n) => { const all = orders(range(n)); return sum(all.map((o) => { let k = 0; const list = []; for (const v of o) { let at = 0; while (at < list.length && (k++, list[at] < v)) at++; list.splice(at, 0, v); } return k; })) / all.length; };
const looks = (n, x) => { let [lo, hi, k] = [0, n, 0]; while (lo < hi) { const m = lo + floor((hi - lo) / 2); k++; if (m < x) lo = m + 1; else hi = m; } return k; };
const products = (n) => { let k = 0; for (let left = n; left; left >>= 1) { if (left & 1) k++; if (left > 1) k++; } return k; };
/** Shortest addition chain, by depth. */
const chain = (n) => { const go = (c, left) => c.at(-1) === n || (left > 0 && c.at(-1) * 2 ** left >= n && c.some((a) => c.some((b) => a + b > c.at(-1) && go([...c, a + b], left - 1)))); let k = 0; while (!go([1], k)) k++; return k; };
const steps = (a, b) => { let k = 0; while (b) { [a, b] = [b, a % b]; k++; } return k; };
const flag = (a) => { let [p, i, q, k] = [0, 0, a.length, 0]; const swap = (x, y) => { [a[x], a[y]] = [a[y], a[x]]; k++; }; while (i < q) { if (a[i] === 0) swap(p++, i++); else if (a[i] === 1) i++; else swap(--q, i); } return a.every((v, j) => !j || a[j - 1] <= v) ? k : NaN; };
const quick = (n) => { let k = 0; for (let v = n; v >= 2; v = floor((v - 1) / 2)) k++; return k; };

/** Fewest shifts-and-adds: k additions or subtractions of shifted earlier results, up to 4096. */
const adds = (c) => {
  const shifts = (v) => range(14).map((i) => v * 2 ** i).filter((v2) => v2 <= 4096);
  const go = (have, left) => have.some((v) => shifts(v).includes(c)) || (left > 0 && have.some((a) => have.some((b) => shifts(a).some((s) => shifts(b).some((t) => [s + t, s - t].some((v) => v > 0 && !have.includes(v) && go([...have, v], left - 1)))))));
  let k = 0; while (!go([1], k)) k++; return k;
};
const magic = (d, bits) => { let k = 0; while (true) { const M = (2n ** BigInt(bits + k) + BigInt(d) - 1n) / BigInt(d); const top = 2n ** BigInt(bits); const last = top - 1n - ((top - 1n - BigInt(d - 1)) % BigInt(d)); if ([last, last - BigInt(d), top - 1n].every((x) => (x * M) >> BigInt(bits + k) === x / BigInt(d))) return k; k++; } };

/** The robot: pebbles in a map, one step per command. */
const robot = (text, pebbles, east = false) => {
  const code = []; const labels = {}; for (const line of text.split('·')) { const m = line.trim().match(/^(?:(\w+): )?(.*)$/); if (m[1]) labels[m[1]] = code.length; code.push(m[2].split(' ')); }
  let [r, c, d, pc, n, moves] = [0, 0, east ? 1 : 0, 0, 0, 0]; const D = [[-1, 0], [0, 1], [1, 0], [0, -1]]; const key = () => `${r},${c}`; const has = () => pebbles.get(key()) ?? 0; const edge = () => { const [y, x] = [r + D[d][0], c + D[d][1]]; return y < 0 || x < 0 || y > 255 || x > 255; };
  for (;;) {
    const [op, to] = code[pc++]; n++;
    if (op === 'halt') return { n, r, c, moves };
    if (op === 'left') d = (d + 3) % 4; else if (op === 'right') d = (d + 1) % 4; else if (op === 'move') { if (edge()) throw new Error('edge'); r += D[d][0]; c += D[d][1]; moves++; }
    else if (op === 'get') { if (!has()) throw new Error('no pebble'); pebbles.set(key(), has() - 1); } else if (op === 'put') pebbles.set(key(), has() + 1);
    else if (op === 'jump') pc = labels[to]; else if (op === 'border') { if (edge()) pc = labels[to]; } else if (op === 'pebble') { if (has()) pc = labels[to]; }
  }
};
const COMPARE = 'right · loop: pebble a · halt · a: get · move · pebble b · halt · b: get · left · left · move · right · right · jump loop';
const compare = (x, y) => { const m = robot(COMPARE, new Map([['0,0', x], ['0,1', y]])); return m.c === (x <= y ? 0 : 1) ? m.n : NaN; };
const pairs = range(16).flatMap((x) => range(16).map((y) => compare(x, y)));
const middle = (d) => { let [a, b, at, n] = [0, d, 0, 0]; const go = (to) => { n += abs(to - at); at = to; }; while (a !== b) { go(a + 1); a++; if (a === b) break; go(b); go(b - 1); b--; if (a !== b) go(a); } return a === d / 2 ? n : NaN; };
const winding = () => { const seen = new Set(['0,0']); let [r, c, n] = [0, 0, 0]; for (;;) { if (r % 2 ? c > 0 : c < 255) c += r % 2 ? -1 : 1; else if (r < 255) r++; else break; n++; seen.add(`${r},${c}`); } return seen.size === 65536 ? n : NaN; };

/** Branch offset by reading the bits as text. */
const offset = (w) => { const b = w.toString(2).padStart(32, '0'); return parseInt(b[0] + b[24] + b.slice(1, 7) + b.slice(20, 24) + '0', 2) - (b[0] === '1' ? 8192 : 0); };
const split = (v) => { for (let l = -2048; l < 2048; l++) if ((((v - l) % 4096) + 4096) % 4096 === 0) return [((v - l) / 4096) % 2 ** 20, l]; return null; };

export const C_SECOND = {
  'ca-x-bit': [
    () => new Int8Array([0xC3])[0], () => range(65536).filter((x) => ((-x) & 0xFFFF) === x).length, () => sum(range(256).map((a) => range(256).filter((b) => i8(a + b) !== i8(a) + i8(b)).length)), () => sum(range(256).map((x) => x & -x)) / 256,
    () => range(65536).filter((x) => (x - 0x0101) & ~x & 0x8080).length, () => range(65536).filter((x) => (x - 0x0101) & ~x & 0x8000 && x >> 8).length,
  ],
  'ca-x-kontrol': [
    () => products(1000), () => chain(15), () => { let k = 0; for (let b = 1; b < 1000; b++) for (let r = 0; r < b; r++) k = max(k, steps(b + r, b)); return k; }, () => sum(range(1001).map((x) => looks(1000, x))) / 1001,
    () => { let k = 0; for (let i = 1; i <= 1000; i++) for (let j = i; j <= 1000; j += i) k++; return k; }, () => (900 / 6) * sum(range(729).map((v) => flag(range(6).map((i) => floor(v / 3 ** i) % 3)))) / 729,
  ],
  'ca-x-penunjuk': [
    () => { let k = 0; for (let i = 0; i < 300; i++) for (let j = 0; j < 400; j++) { if (i === 7 && j === 11) return k; k += 8; } return NaN; }, () => misses(300, 400), () => misses(300, 400, true), () => misses(256, 400, true),
    () => { let R = 1; while (misses(R + 1, 512, true) === (R + 1) * 64) R++; return R; }, () => { let n = 0; for (let i = 0; ; i++) { n += 10001; if (i >= 10000) return n; } },
  ],
  'ca-x-struktur': [
    () => layout([1, 8, 1, 4, 2, 1]), () => orders([1, 8, 1, 4, 2, 1]).filter((o) => layout(o) === 24).length, () => range(8000).filter((i) => floor((24 * i) / 64) !== floor((24 * i + 23) / 64)).length / 80,
    () => new Set(range(1e6).map((i) => floor((24 * i + 8) / 64))).size / new Set(range(1e6).map((i) => floor((4 * i) / 64))).size, () => { const extra = (n) => inserting(n) - inserting(n - 1); if (abs(extra(7) - (3 + 1 - 1 / 7)) > 1e-9) return NaN; let all = inserting(6); for (let i = 7; i <= 1000; i++) all += (i + 1) / 2 - 1 / i; return all; },
  ],
  'ca-x-tumpukan': [
    () => crowd().all.length, () => { const { h, all } = crowd(); all.forEach((b, i) => { if (i % 2 === 0) h.put(b); }); return h.largest(); }, () => story().largest(), () => { const h = story(); return h.get(50) && h.get(376) ? h.free() : NaN; },
    () => { const [used, holes] = [10000 * 96, (10000 / 2) * 64]; return 100 - (100 * used) / (used + holes); }, () => 64 * quick(1e6),
  ],
  'ca-x-instruksi': [
    () => split(0x89ABCDEF)[1], () => split(0x89ABCDEF)[0], () => new Set([...range(4096).map((i) => (i - 2048) >>> 0), ...range(2 ** 20).map((i) => i * 4096)]).size, () => offset(0xAAB51AE3),
    () => { let n = 0; while (4 * (n + 1) <= 4096) n++; return n; }, () => { let n = 0; while (4 * (n + 2) <= 2 ** 20) n++; return n; },
  ],
  'ca-x-panggil': [
    () => { let k = 0; const f = (n) => { k++; return n < 2 ? n : f(n - 1) + f(n - 2); }; f(10); return k; }, () => only(fib, fib.done), () => only(fib, fib.stack), () => only(fib, fib.memory), () => only(fib, fib.clocks), () => { const m = cpu(LOOP, [10]); return only(m, m.clocks); },
  ],
  'ca-x-kompilasi': [
    () => dot(DOT, 1000), () => dot(DOT4, 1000), () => dot(DOT, 1000) / 1000 / (dot(DOT4, 4000) / 4000 - (3 + 1 + 2) / 4), () => magic(1000, 32), () => adds(1000), () => { const a = [1, 2, 3, 4, 5]; for (let i = 0; i < 5; i++) a[i] += a[2]; return sum(a); },
  ],
  'ca-x-kerikil': [() => compare(9, 12), () => max(...pairs), () => sum(pairs) / 256, () => robot('loop: border done · move · jump loop · done: halt', new Map(), true).n, () => middle(254), winding],
};

export const C_AGAIN = {
  'ca-l-bit': ({ a, b }) => (((a - b) << 20) >> 20) >> 2,
  'ca-l-kontrol': ({ n }) => products(n),
  'ca-l-penunjuk': ({ s, A, B, C, i, j, k }) => { let at = 0; for (let x = 0; x < A; x++) for (let y = 0; y < B; y++) for (let z = 0; z < C; z++) { if (x === i && y === j && z === k) return at; at += s; } return NaN; },
  'ca-l-struktur': ({ f }) => layout(f) - min(...(f.length < 6 ? orders(f) : [...range(300)].map((n) => (n ? [...f].sort((a, b) => ((a * 7 + n * 13) % 11) - ((b * 7 + n * 13) % 11)) : [...f].sort((a, b) => b - a)))).map(layout)),
  'ca-l-tumpukan': ({ frame, calls, irq }) => { let worst = 0; const go = (i, used) => { worst = max(worst, used + frame[i]); calls[i].forEach((j) => go(j, used + frame[i])); }; go(0, irq); return worst; },
  'ca-l-instruksi': ({ w }) => offset(w),
  'ca-l-panggil': ({ k, own, leaf, n }) => { let all = 0; const go = (m) => { if (!m) { all += leaf; return; } all += own; for (let i = 0; i < k; i++) go(m - 1); }; go(n); return all; },
  'ca-l-kompilasi': ({ d }) => { for (let k = 0; ; k++) { const M = Math.ceil(2 ** (16 + k) / d); let ok = true; for (let x = d - 1; ok && x < 65536; x += d) ok = floor((x * M) / 2 ** (16 + k)) === floor(x / d); if (ok) return k; } },
};
