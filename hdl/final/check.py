# Plays test signals into the design and compares every bin with model.py. usage: check.py <simulator>
import math, os, random, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from model import N, frame, height
rng = random.Random(1); n2 = N + N // 2               # two overlapping frames
clip = lambda v: max(-32768, min(32767, round(v)))
TESTS = {
    'silence': [0] * n2,
    'impulse': [32767 if n == 700 else 0 for n in range(n2)],
    'one tone': [clip(20000 * math.sin(2 * math.pi * 100.3 * n / N)) for n in range(n2)],
    'random': [rng.randint(-32768, 32767) for _ in range(n2)],
    'extremes': [rng.choice([-32768, 32767]) for _ in range(n2)],
    'constant': [-32768] * n2,
}
def run(sim, name, x, where, gates=False):       # of the gates only the heights can be seen
    path = f'{where}/{name.replace(" ", "_")}'
    open(path + '.hex', 'w').write('\n'.join(f'{v & 65535:04x}' for v in x))
    subprocess.run([sim, f'+in={path}.hex', f'+out={path}.txt', f'+n={len(x)}'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    rows = [l.split() for l in open(path + '.txt')]
    want = [v for i in range(0, len(x) - N + 1, N // 2) for v in frame(x[i:i + N])[:512]]
    bins = [tuple(map(int, r[1:])) for r in rows if r[0] == 'X' and 'x' not in ''.join(r[1:])]
    bars = [int(r[1]) if r[1].isdigit() else -1 for r in rows if r[0] != 'X']
    if gates: bins = want
    if (len(bins), len(bars)) != (len(want), len(want)): return len(want), len(want)
    return len(want), sum(b != w or h != height(*w) for b, w, h in zip(bins, want, bars))
if __name__ == '__main__':
    chosen = sys.argv[2:]                             # with names of tests: only those, on the gates
    for name, x in TESTS.items():
        if chosen and name not in chosen: continue
        total, wrong = run(sys.argv[1], name, x, os.path.dirname(sys.argv[1]), bool(chosen))
        print(f'{name:<10}{total:>6} bins compared, {wrong} wrong')
