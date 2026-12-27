"""Heaps: building one at once against one by one, and reading only the smallest items."""
from math import log2
from random import Random


def sink(a, i, n):
    """Moves a[i] down until both children are larger. Returns the number of swaps."""
    swaps = 0
    while 2 * i + 1 < n:
        c = 2 * i + 1
        if c + 1 < n and a[c + 1] < a[c]:
            c += 1
        if a[i] <= a[c]:
            break
        a[i], a[c], i, swaps = a[c], a[i], c, swaps + 1
    return swaps


def rise(a, i):
    swaps = 0
    while i and a[i] < a[(i - 1) // 2]:
        a[i], a[(i - 1) // 2], i, swaps = a[(i - 1) // 2], a[i], (i - 1) // 2, swaps + 1
    return swaps


def at_once(keys):
    a = list(keys)
    return sum(sink(a, i, len(a)) for i in reversed(range(len(a) // 2))), a


def one_by_one(keys):
    a, swaps = [], 0
    for k in keys:
        a.append(k)
        swaps += rise(a, len(a) - 1)
    return swaps, a


def pop(a):
    top, last = a[0], a.pop()
    if a:
        a[0] = last
        sink(a, 0, len(a))
    return top


rng = Random(4)
print('swaps per item       at once  one by one')
for n in (1023, 65535):
    for name, keys in ('falling', range(n, 0, -1)), ('random', rng.sample(range(n), n)):
        (x, a), (y, b) = at_once(keys), one_by_one(keys)
        assert all(h[i] >= h[(i - 1) // 2] for h in (a, b) for i in range(1, n))
        print(f'{n:6} {name:10}{x / n:11.2f}{y / n:12.2f}')
keys = rng.sample(range(10 ** 6), 65535)
_, a = at_once(keys)
print('ten smallest:', [pop(a) for _ in range(10)] == sorted(keys)[:10], f'with about 10 * 2 log2(n) = {10 * 2 * log2(65535):.0f} comparisons after building')
