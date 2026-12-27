"""Useful clock skew: the shortest period is a question about loops in a graph."""
from fractions import Fraction as F
from itertools import permutations

# (from register, to register, slowest logic, fastest logic) in ps; setup and hold are included.
PATHS = [(0, 1, 900, 300), (1, 2, 500, 200), (2, 3, 950, 350), (3, 0, 450, 150), (1, 0, 600, 250), (2, 0, 700, 400)]
N = 4


def constraints(period):
    """Arrival times s of the clock: s_u + slow <= s_v + period, and s_u + fast >= s_v. As (u, v, w): s_v <= s_u + w."""
    return [(v, u, period - slow) for u, v, slow, _ in PATHS] + [(u, v, fast) for u, v, _, fast in PATHS]


def solve(edges):
    """All start at 0, as if one extra node had an edge of weight 0 to each."""
    s = [0] * N
    for _ in range(N + 1):
        new = [min([s[v]] + [s[u] + w for u, x, w in edges if x == v]) for v in range(N)]
        if new == s:
            return s
        s = new
    return None


def shortest_period():
    """The least period for which no loop is negative, looking at every simple loop."""
    best = F(0)
    kinds = {}
    for u, v, slow, fast in PATHS:
        kinds.setdefault((v, u), []).append((1, -slow))
        kinds.setdefault((u, v), []).append((0, fast))
    for k in range(2, N + 1):
        for loop in permutations(range(N), k):
            sums = [(0, 0)]
            for u, v in zip(loop, loop[1:] + loop[:1]):
                sums = [(a + c, b + d) for a, b in sums for c, d in kinds.get((u, v), [])]
            best = max([best] + [F(-b, a) for a, b in sums if a])
    return best


print('without skew:', max(slow for _, _, slow, _ in PATHS), 'ps')
low, high = 0, 950
while high - low > 1:
    mid = (low + high) // 2
    low, high = (low, mid) if solve(constraints(mid)) else (mid, high)
s = solve(constraints(high))
print('with skew, by search:', high, 'ps, clock arrives at', [x - min(s) for x in s])
print('from the loops:', shortest_period(), 'ps')
