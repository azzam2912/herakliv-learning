"""Placement: 64 cells wired like an 8 x 8 grid, in a drawer of 64 places. The best wire length is 112."""
import math, random

SIDE = 8
NETS = [(r * SIDE + c, r * SIDE + c + d) for r in range(SIDE) for c in range(SIDE) for d in (1, SIDE) if (d == 1 and c < SIDE - 1) or (d == SIDE and r < SIDE - 1)]
OF = [[k for k, net in enumerate(NETS) if cell in net] for cell in range(SIDE * SIDE)]
length = lambda at, k: abs(at[NETS[k][0]][0] - at[NETS[k][1]][0]) + abs(at[NETS[k][0]][1] - at[NETS[k][1]][1])
total = lambda at: sum(length(at, k) for k in range(len(NETS)))

def shuffled(rng):
    places = [(x, y) for x in range(SIDE) for y in range(SIDE)]; rng.shuffle(places)
    return places

def swaps(at, rng, hot, cold, steps):
    """Swap random pairs. Worse is accepted with probability exp(-worse / T); hot = 0 accepts only better or equal."""
    at = list(at)
    for i in range(steps):
        T = hot * (cold / hot) ** (i / steps) if hot else 0
        a, b = rng.randrange(len(at)), rng.randrange(len(at))
        touched = set(OF[a]) | set(OF[b]); before = sum(length(at, k) for k in touched)
        at[a], at[b] = at[b], at[a]
        worse = sum(length(at, k) for k in touched) - before
        if worse > 0 and (T == 0 or rng.random() >= math.exp(-worse / T)): at[a], at[b] = at[b], at[a]
    return at

def springs(rng):
    """Four corner cells are fixed (pins); every net is a spring. Solve for rest, then sort into rows and columns."""
    last = SIDE - 1
    pins = {0: (0, 0), last: (0, last), SIDE * last: (last, 0), SIDE * SIDE - 1: (last, last)}
    at = [pins.get(c, (rng.random() * last, rng.random() * last)) for c in range(SIDE * SIDE)]
    for _ in range(3000):
        for c in range(SIDE * SIDE):
            if c not in pins:
                near = [at[n] for k in OF[c] for n in NETS[k] if n != c]
                at[c] = (sum(p[0] for p in near) / len(near), sum(p[1] for p in near) / len(near))
    legal = [None] * len(at)
    rows = sorted(range(len(at)), key=lambda c: at[c][0])
    for r in range(SIDE):
        for x, c in enumerate(sorted(rows[r * SIDE:(r + 1) * SIDE], key=lambda c: at[c][1])): legal[c] = (r, x)
    return legal

if __name__ == '__main__':
    runs = range(10)
    show = lambda name, xs: print('%-36s mean %6.1f   best %4d' % (name, sum(xs) / len(xs), min(xs)))
    show('random', [total(shuffled(random.Random(s))) for s in runs])
    show('swap only if not worse', [total(swaps(shuffled(random.Random(s)), random.Random(s), 0, 0, 100000)) for s in runs])
    show('annealing, T from 5 to 0.2', [total(swaps(shuffled(random.Random(s)), random.Random(s), 5, 0.2, 100000)) for s in runs])
    show('springs, then sorted into rows', [total(springs(random.Random(s))) for s in runs])
    show('springs, then annealing from T = 0.5', [total(swaps(springs(random.Random(s)), random.Random(s), 0.5, 0.2, 100000)) for s in runs])
