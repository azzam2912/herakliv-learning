"""Units that an operation uses more than once: how often may a new operation start?"""
from fractions import Fraction

# One row per unit: the clocks (0, 1, ...) in which one operation uses it.
TABLES = {
    'textbook': [(0, 5), (1, 3), (2,), (4,)],
    'greed fails': [(0, 2, 7)],
    'multiply-add': [(0, 1), (2, 6), (3, 4), (5,)],
}


def forbidden(table):
    return {b - a for row in table for a in row for b in row if b > a}


def graph(bad):
    """States are the sets of distances still forbidden. Waiting d clocks is allowed if d is not in the state."""
    start, longest, edges, todo = frozenset(bad), max(bad), {}, [frozenset(bad)]
    while todo:
        s = todo.pop()
        if s in edges:
            continue
        edges[s] = {d: frozenset(x - d for x in s if x > d) | start for d in range(1, longest + 2) if d not in s}
        todo += edges[s].values()
    return start, edges


def cycles(edges):
    """All simple cycles as lists of waits."""
    order = list(edges)
    for i, first in enumerate(order):
        todo = [(first, (), (first,))]
        while todo:
            s, waits, seen = todo.pop()
            for d, t in edges[s].items():
                if t == first:
                    yield waits + (d,)
                elif t not in seen and order.index(t) > i:
                    todo.append((t, waits + (d,), seen + (t,)))


def greedy(start, edges):
    s, path, waits = start, [], []
    while s not in path:
        path.append(s)
        d = min(edges[s])
        waits.append(d)
        s = edges[s][d]
    return tuple(waits[path.index(s):])


def with_delays(table):
    """Delay uses until each unit is used in different clocks modulo the busiest unit's count. Returns that count and the clocks lost."""
    period, late = max(map(len, table)), 0
    uses = sorted((c, u) for u, row in enumerate(table) for c in row)
    taken = [set() for _ in table]
    for c, u in uses:                                   # an operation does its uses one after the other, so a delay moves the rest too
        while (c + late) % period in taken[u]:
            late += 1
        taken[u].add((c + late) % period)
    return period, late


if __name__ == '__main__':
    print(f'{"":14}{"forbidden":>10}{"greedy":>18}{"mean":>6}{"best":>9}{"mean":>6}{"busiest unit":>14}{"with delays":>22}')
    for name, table in TABLES.items():
        bad = forbidden(table)
        start, edges = graph(bad)
        g = greedy(start, edges)
        best = min(cycles(edges), key=lambda c: (Fraction(sum(c), len(c)), len(c)))
        mean = lambda c: f'{sum(c) / len(c):.2f}'
        text = lambda c: ', '.join(map(str, c))
        print(f'{name:14}{text(sorted(bad)):>10}{text(g):>18}{mean(g):>6}{text(best):>9}{mean(best):>6}{max(map(len, table)):>14}{"every {}, {} later".format(*with_delays(table)):>22}')
