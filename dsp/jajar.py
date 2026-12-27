"""Dynamic programming: lining up two words, and filling a knapsack exactly and nearly."""
from random import Random


def align(a, b, swap=1, gap=1):
    cost = [[gap * (i + j) if i == 0 or j == 0 else 0 for j in range(len(b) + 1)] for i in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            cost[i][j] = min(cost[i - 1][j - 1] + swap * (a[i - 1] != b[j - 1]), cost[i - 1][j] + gap, cost[i][j - 1] + gap)
    i, j, top, low = len(a), len(b), '', ''
    while i or j:                                   # walk back along the choices that gave each minimum
        if i and j and cost[i][j] == cost[i - 1][j - 1] + swap * (a[i - 1] != b[j - 1]):
            i, j, top, low = i - 1, j - 1, a[i - 1] + top, b[j - 1] + low
        elif i and cost[i][j] == cost[i - 1][j] + gap:
            i, top, low = i - 1, a[i - 1] + top, '-' + low
        else:
            j, top, low = j - 1, '-' + top, b[j - 1] + low
    return cost[-1][-1], top, low


def by_value(items):
    """least[v] = smallest weight with total value v."""
    least = [0] + [float('inf')] * sum(v for v, _ in items)
    for v, w in items:
        for t in range(len(least) - 1, v - 1, -1):
            least[t] = min(least[t], least[t - v] + w)
    return least


def exact(items, room):
    least = by_value(items)
    return max(v for v, w in enumerate(least) if w <= room), len(least) * len(items)


def nearly(items, room, eps):
    """Rounds values down to multiples of k. The loss is at most eps times the best."""
    k = eps * max(v for v, _ in items) / len(items)
    rough = [(int(v / k), w) for v, w in items]
    v, steps = exact(rough, room)
    return k * v, steps


for a, b in ('kitten', 'sitting'), ('sirkuit', 'circuit'):
    cost, top, low = align(a, b)
    print(f'{cost}  {top}\n   {low}')
rng = Random(6)
items = [(rng.randint(1000, 9999), rng.randint(10, 99)) for _ in range(30)]
best, steps = exact(items, 600)
print(f'exact: value {best}, {steps} steps')
for eps in (0.01, 0.1, 0.5):
    v, steps = nearly(items, 600, eps)
    print(f'within {eps:.0%}: at least {v:.0f}, {v / best:.1%} of the best, {steps} steps')
