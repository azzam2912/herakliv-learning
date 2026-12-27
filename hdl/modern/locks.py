"""Tries every interleaving of two threads that want the same critical section, on a machine with and without store queues."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / 'arch'))
from litmus import explore  # noqa: E402

# Each thread is a list of steps. {me} and {you} are filled in. 'spin' jumps back `n` steps while the condition holds.
# ('w', place, value), ('spin', n, ((place, value), ...)), ('fence',), ('in',), ('out',), and atomic ('swap', place, value, n): back n steps if it was 1.
LOCKS = {
    'look, then take': [('spin', 0, (('lock', 1),)), ('w', 'lock', 1), ('in',), ('out',), ('w', 'lock', 0)],
    'raise a flag': [('w', 'flag{me}', 1), ('spin', 0, (('flag{you}', 1),)), ('in',), ('out',), ('w', 'flag{me}', 0)],
    'Peterson': [('w', 'flag{me}', 1), ('w', 'turn', '{you}'), ('spin', 1, (('flag{you}', 1), ('turn', '{you}'))), ('in',), ('out',), ('w', 'flag{me}', 0)],
    '  order swapped': [('w', 'turn', '{you}'), ('w', 'flag{me}', 1), ('spin', 1, (('flag{you}', 1), ('turn', '{you}'))), ('in',), ('out',), ('w', 'flag{me}', 0)],
    '  with a fence': [('w', 'flag{me}', 1), ('w', 'turn', '{you}'), ('fence',), ('spin', 1, (('flag{you}', 1), ('turn', '{you}'))), ('in',), ('out',), ('w', 'flag{me}', 0)],
    'atomic swap': [('swap', 'lock', 1, 0), ('in',), ('out',), ('w', 'lock', 0)],
}


def fill(x, me):
    if isinstance(x, tuple):
        return tuple(fill(y, me) for y in x)
    x = x.format(me=me, you=1 - me) if isinstance(x, str) else x
    return int(x) if isinstance(x, str) and x.isdigit() else x


def check(steps, queues):
    """(both inside at once?, can everyone get stuck?, states)"""
    code = [[fill(s, t) for s in steps] for t in (0, 1)]
    put = lambda a, t, v: a[:t] + (v,) + a[t + 1:]
    seen_both, stuck, seen = False, False, set()

    def moves(state):
        nonlocal seen_both
        memory, at, queue, tested, inside = state
        seen.add(state)
        seen_both |= all(inside)
        for t in (0, 1):
            if queue[t]:
                (place, value), *rest = queue[t]
                yield tuple(sorted({**dict(memory), place: value}.items())), at, put(queue, t, tuple(rest)), tested, inside
            if at[t] == len(code[t]):
                continue
            op, *a = code[t][at[t]]
            on = put(at, t, at[t] + 1)
            see = lambda place: next((v for p, v in reversed(queue[t]) if p == place), dict(memory).get(place, 0))
            if op == 'w' and queues:
                yield memory, on, put(queue, t, queue[t] + (tuple(a),)), tested, inside
            elif op == 'w':
                yield tuple(sorted({**dict(memory), a[0]: a[1]}.items())), on, queue, tested, inside
            elif op == 'spin':                                     # one read per step; enter at the first test that fails
                place, value = a[1][tested[t]]
                if see(place) != value:
                    yield memory, on, queue, put(tested, t, 0), inside
                else:
                    yield memory, at, queue, put(tested, t, (tested[t] + 1) % len(a[1])), inside
            elif op == 'swap' and not queue[t] and see(a[0]) == 0:
                yield tuple(sorted({**dict(memory), a[0]: a[1]}.items())), on, queue, tested, inside
            elif op == 'fence' and not queue[t]:
                yield memory, on, queue, tested, inside
            elif op in ('in', 'out'):
                yield memory, on, queue, tested, put(inside, t, op == 'in')

    start = ((), (0, 0), ((), ()), (0, 0), (False, False))
    explore(start, moves, lambda s: s)
    # A state is stuck if no path from it reaches the end. Walk backwards from the ends.
    before, done = {}, []
    for s in list(seen):
        after = [m for m in moves(s)]
        for n in after:
            before.setdefault(n, []).append(s)
        if all(at == len(c) for at, c in zip(s[1], code)) and not any(s[2]):
            done.append(s)
    good = set(done)
    while done:
        for p in before.get(done.pop(), []):
            if p not in good:
                good.add(p)
                done.append(p)
    return seen_both, len(good) < len(seen), len(seen)


if __name__ == '__main__':
    print(f'{"":18}{"one at a time":>28}{"with store queues":>28}')
    for name, steps in LOCKS.items():
        cells = []
        for queues in (False, True):
            both, stuck, states = check(steps, queues)
            cells.append(f'{"both inside" if both else "can get stuck" if stuck else "safe"} ({states})')
        print(f'{name:18}' + ''.join(f'{c:>28}' for c in cells))
