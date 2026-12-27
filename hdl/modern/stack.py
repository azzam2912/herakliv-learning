"""Miss counts for every cache size from one pass, the anomaly of first-in first-out, the best possible choice, and matrix products."""
import sys
from collections import OrderedDict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / 'arch'))
from rv import Machine  # noqa: E402
from ooo import data_for, source  # noqa: E402


def lru(trace, size):
    held, misses = OrderedDict(), 0
    for x in trace:
        if x in held:
            held.move_to_end(x)
            continue
        misses += 1
        if len(held) == size:
            held.popitem(last=False)
        held[x] = 1
    return misses


def fifo(trace, size):
    held, misses = [], 0
    for x in trace:
        if x not in held:
            misses += 1
            held = held[-(size - 1):] + [x] if size > 1 else [x]
    return misses


def best(trace, size):
    """Throw out the line that is needed last (Belady)."""
    held, misses = set(), 0
    for i, x in enumerate(trace):
        if x not in held:
            misses += 1
            if len(held) == size:
                rest = trace[i:]
                held.remove(max(held, key=lambda y: rest.index(y) if y in rest else len(trace)))
            held.add(x)
    return misses


def distances(trace):
    """How many different lines were used since the last use of the same one, itself included. None on a first use."""
    stack, out = [], []
    for x in trace:
        out.append(stack.index(x) + 1 if x in stack else None)
        if x in stack:
            stack.remove(x)
        stack.insert(0, x)
    return out


def loads_and_stores(name):
    m, trace = Machine(source(name), data_for(name)), []
    while True:
        w = m.rom[m.pc >> 2]
        if w & 127 == 3:
            trace.append((m.x[w >> 15 & 31] + (w >> 20)) >> 4)              # lines of 16 bytes; our offsets are not negative
        pc, _, _, at, _ = m.step()
        if at is not None:
            trace.append(at >> 4)
        if m.pc == pc:
            return trace


def product(kind, n, b=8, line=8):
    """Lines touched by C += A B for n x n matrices, one after the other in memory."""
    a, bb, c = (lambda i, j, k=k: (k * n * n + i * n + j) // line for k in range(3))
    if kind == 'ijk':
        for i in range(n):
            for j in range(n):
                for k in range(n):
                    yield from (a(i, k), bb(k, j), c(i, j))
    elif kind == 'ikj':
        for i in range(n):
            for k in range(n):
                for j in range(n):
                    yield from (a(i, k), bb(k, j), c(i, j))
    elif kind == 'blocks':
        for i0 in range(0, n, b):
            for j0 in range(0, n, b):
                for k0 in range(0, n, b):
                    for i in range(i0, i0 + b):
                        for k in range(k0, k0 + b):
                            for j in range(j0, j0 + b):
                                yield from (a(i, k), bb(k, j), c(i, j))
    else:                                                  # halves: never told how large the cache is
        def go(i0, j0, k0, m):
            if m == 1:
                yield from (a(i0, k0), bb(k0, j0), c(i0, j0))
                return
            h = m // 2
            for i in (0, h):
                for k in (0, h):
                    for j in (0, h):
                        yield from go(i0 + i, j0 + j, k0 + k, h)
        yield from go(0, 0, 0, n)


if __name__ == '__main__':
    t = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
    print('misses on 1 2 3 4 1 2 5 1 2 3 4 5')
    print(f'  {"places":20}' + ''.join(f'{k:6}' for k in range(1, 6)))
    for name, f in (('first in, first out', fifo), ('least recent', lru), ('best', best)):
        print(f'  {name:20}' + ''.join(f'{f(t, k):6}' for k in range(1, 6)))
    print('misses of three programs, by number of lines, all from one pass')
    sizes = (1, 2, 4, 8, 16, 32)
    print(f'  {"lines":20}' + ''.join(f'{k:6}' for k in sizes))
    for name in ('sort', 'list', 'fib'):
        trace = loads_and_stores(name)
        d = distances(trace)
        row = [sum(x is None or x > k for x in d) for k in sizes]
        assert row == [lru(trace, k) for k in sizes]
        print(f'  {name:20}' + ''.join(f'{r:6}' for r in row))
    n = 64
    print(f'{n} x {n} matrices, a cache of 32 lines of 8 numbers')
    for kind, text in (('ijk', 'rows times columns'), ('ikj', 'inner loop along rows'), ('blocks', 'blocks of 8'), ('halves', 'halves of halves')):
        print(f'  {text:24}{lru(product(kind, n), 32):8} misses')
