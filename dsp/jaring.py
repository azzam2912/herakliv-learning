"""A netlist as a graph: an order in which gates can be evaluated, or the loop that prevents it."""
from collections import deque

ADDER = {'p': ('a', 'b'), 'g': ('a', 'b'), 'sum': ('p', 'cin'), 't': ('p', 'cin'), 'cout': ('g', 't')}
# Two enable circuits that wait for each other through plain gates.
BROKEN = {'go1': ('req1', 'busy2'), 'busy1': ('go1', 'mask'), 'go2': ('req2', 'busy1'), 'busy2': ('go2',), 'led': ('go1',)}


def order(gates):
    """Depth first: a gate is finished after everything it reads. Meeting an unfinished gate again is a loop."""
    state, done, path = {}, [], []

    def visit(g):
        if g not in gates or state.get(g) == 'finished':
            return None
        if state.get(g) == 'open':
            return path[path.index(g):] + [g]
        state[g] = 'open'
        path.append(g)
        for source in gates[g]:
            loop = visit(source)
            if loop:
                return loop
        path.pop()
        state[g] = 'finished'
        done.append(g)
        return None

    for g in gates:
        loop = visit(g)
        if loop:
            return 'loop', loop[::-1]
    return 'order', done


def jugs(a, b, goal):
    """Breadth first over (amount in jug a, amount in jug b): the fewest pours that measure `goal`."""
    dist, todo = {(0, 0): 0}, deque([(0, 0)])
    while todo:
        x, y = s = todo.popleft()
        if goal in s:
            return dist[s], len(dist)
        ab, ba = min(x, b - y), min(y, a - x)
        for t in (a, y), (x, b), (0, y), (x, 0), (x - ab, y + ab), (x + ba, y - ba):
            if t not in dist:
                dist[t] = dist[s] + 1
                todo.append(t)
    return None, len(dist)


for name, gates in ('full adder', ADDER), ('two enables', BROKEN):
    kind, names = order(gates)
    print(f'{name}: {kind} {" -> ".join(names)}')
for a, b, goal in (5, 3, 4), (9, 4, 6), (31, 17, 1), (6, 4, 3):
    steps, seen = jugs(a, b, goal)
    print(f'jugs {a} and {b}, measure {goal}: {steps} steps, {seen} states seen')
