"""Schedules loops for a machine that starts several operations per clock, one round every II clocks (modulo scheduling)."""
from math import ceil

UNITS = {'mem': 1, 'mul': 1, 'add': 1}                       # operations of each kind that can start per clock
WAIT = {'load': 3, 'store': 1, 'mul': 4, 'add': 2, 'step': 1}
KIND = {'load': 'mem', 'store': 'mem', 'mul': 'mul', 'add': 'add', 'step': 'add'}
# Loops: operations, and dependences (from, to, rounds later). A round is one pass through the loop.
LOOPS = {
    'y[i] += a x[i]': (['load x', 'load y', 'mul a', 'add', 'store y', 'step i'], [(0, 2, 0), (2, 3, 0), (1, 3, 0), (3, 4, 0), (5, 5, 1)]),
    's += x[i] y[i]': (['load x', 'load y', 'mul', 'add s', 'step i'], [(0, 2, 0), (1, 2, 0), (2, 3, 0), (3, 3, 1), (4, 4, 1)]),
    'x[i] = a x[i-1] + b': (['mul a', 'add b', 'store x', 'step i'], [(0, 1, 0), (1, 0, 1), (1, 2, 0), (3, 3, 1)]),
    'x[i] = a x[i-3] + b': (['mul a', 'add b', 'store x', 'step i'], [(0, 1, 0), (1, 0, 3), (1, 2, 0), (3, 3, 1)]),
}
verb = lambda op: op.split()[0]


def bounds(ops, deps):
    """The busiest unit, and the slowest circle: clocks around it divided by rounds around it."""
    busy = max(ceil(sum(KIND[verb(o)] == u for o in ops) / k) for u, k in UNITS.items())
    circle = 0
    def walk(first, at, clocks, rounds, seen):
        nonlocal circle
        for a, b, later in deps:
            if a == at:
                c, r = clocks + WAIT[verb(ops[a])], rounds + later
                if b == first:
                    circle = max(circle, ceil(c / r))
                elif b not in seen and b > first:
                    walk(first, b, c, r, seen | {b})
    for i in range(len(ops)):
        walk(i, i, 0, 0, {i})
    return busy, circle


def schedule(ops, deps, ii, last=24):
    """Start clocks with every dependence kept and no unit used twice in the same clock modulo ii, found by trying."""
    start = {}
    def fits(i, t):
        if sum(KIND[verb(ops[j])] == KIND[verb(ops[i])] and (start[j] - t) % ii == 0 for j in start) >= UNITS[KIND[verb(ops[i])]]:
            return False
        at = {**start, i: t}
        return all(at[b] + ii * later >= at[a] + WAIT[verb(ops[a])] for a, b, later in deps if a in at and b in at)
    def go(i):
        if i == len(ops):
            return True
        for t in range(last):
            if fits(i, t):
                start[i] = t
                if go(i + 1):
                    return True
                del start[i]
        return False
    return dict(start) if go(0) else None


def replay(ops, deps, start, ii, rounds=100):
    """Lay out many rounds and check every clock and every dependence. Returns the clocks used."""
    used, end = {}, 0
    for r in range(rounds):
        for i, o in enumerate(ops):
            t = r * ii + start[i]
            used[KIND[verb(o)], t] = used.get((KIND[verb(o)], t), 0) + 1
            end = max(end, t + WAIT[verb(o)])
        for a, b, later in deps:
            if r >= later:
                assert r * ii + start[b] >= (r - later) * ii + start[a] + WAIT[verb(ops[a])]
    assert all(n <= UNITS[u] for (u, _), n in used.items())
    return end


if __name__ == '__main__':
    print(f'{"clocks per round":24}{"units":>7}{"circle":>8}{"found":>7}{"one round":>11}{"100 rounds":>12}{"no overlap":>12}')
    for name, (ops, deps) in LOOPS.items():
        busy, circle = bounds(ops, deps)
        ii = next(k for k in range(1, 99) if (s := schedule(ops, deps, k)))
        alone = replay(ops, [d for d in deps if not d[2]], schedule(ops, [d for d in deps if not d[2]], 99), 99, 1)
        print(f'{name:24}{busy:7}{circle:8}{ii:7}{alone:11}{replay(ops, deps, s, ii):12}{100 * alone:12}')
    name = 'y[i] += a x[i]'
    ops, deps = LOOPS[name]
    s = schedule(ops, deps, 3)
    print(f'{name}, a new round every 3 clocks. Round number behind each operation:')
    for t in range(max(s.values()) + 1):
        print(f'  clock {t:2}  ' + ', '.join(f'{o} ({(t - s[i]) // 3})' for i, o in enumerate(ops) if t >= s[i] and (t - s[i]) % 3 == 0))
