"""All results that small parallel programs can have, on three kinds of machine."""
# ('w', place, value), ('r', place) and ('f',) for a fence. Every place starts at 0.
TESTS = {
    'store buffer': ([[('w', 'x', 1), ('r', 'y')], [('w', 'y', 1), ('r', 'x')]], (0, 0)),
    '  with fences': ([[('w', 'x', 1), ('f',), ('r', 'y')], [('w', 'y', 1), ('f',), ('r', 'x')]], (0, 0)),
    'message': ([[('w', 'x', 1), ('w', 'y', 1)], [('r', 'y'), ('r', 'x')]], (1, 0)),
    '  with fences ': ([[('w', 'x', 1), ('f',), ('w', 'y', 1)], [('r', 'y'), ('f',), ('r', 'x')]], (1, 0)),
    'load buffer': ([[('r', 'x'), ('w', 'y', 1)], [('r', 'y'), ('w', 'x', 1)]], (1, 1)),
    'two readers': ([[('w', 'x', 1)], [('w', 'y', 1)], [('r', 'x'), ('r', 'y')], [('r', 'y'), ('r', 'x')]], (1, 0, 1, 0)),
    'own store': ([[('w', 'x', 1), ('r', 'x')]], (0,)),
}


def explore(start, moves, result):
    seen, todo, results = {start}, [start], set()
    while todo:
        s = todo.pop()
        after = list(moves(s))
        if not after:
            results.add(result(s))
        for t in after:
            if t not in seen:
                seen.add(t)
                todo.append(t)
    return results


def outcomes(program, kind):
    """'SC': one instruction at a time. 'TSO': stores wait in a queue of their core. 'weak': a core may also run its
    instructions in any order, except across a fence or between two that use the same place."""
    n = len(program)
    reads = [(t, i) for t in range(n) for i, op in enumerate(program[t]) if op[0] == 'r']
    put = lambda t, i, v: t[:i] + (v,) + t[i + 1:]

    def ready(t, i, done):
        op = program[t][i]
        for j, old in enumerate(program[t][:i]):
            if j in done:
                continue
            if kind != 'weak' or 'f' in (op[0], old[0]) or op[1] == old[1]:
                return False
        return True

    def moves(state):
        memory, done, queue, got = state
        for t in range(n):
            if queue[t]:                                       # the oldest waiting store reaches memory
                place, value = queue[t][0]
                m = dict(memory)
                m[place] = value
                yield tuple(sorted(m.items())), done, put(queue, t, queue[t][1:]), got
            for i, op in enumerate(program[t]):
                if i in done[t] or not ready(t, i, done[t]):
                    continue
                now = put(done, t, done[t] | {i})
                if op[0] == 'f':
                    if not queue[t]:
                        yield memory, now, queue, got
                elif op[0] == 'w':
                    if kind == 'SC':
                        m = dict(memory)
                        m[op[1]] = op[2]
                        yield tuple(sorted(m.items())), now, queue, got
                    else:
                        yield memory, now, put(queue, t, queue[t] + (op[1:],)), got
                else:                                          # look in the own queue first, youngest store first
                    mine = [v for p, v in queue[t] if p == op[1]]
                    value = mine[-1] if mine else dict(memory)[op[1]]
                    yield memory, now, queue, put(got, reads.index((t, i)), value)

    start = ((('x', 0), ('y', 0)), (frozenset(),) * n, ((),) * n, (None,) * len(reads))
    return explore(start, moves, lambda s: s[3])


if __name__ == '__main__':
    print(f'{"":16}{"asked":>14}' + ''.join(f'{k:>14}' for k in ('SC', 'TSO', 'weak')))
    for name, (program, asked) in TESTS.items():
        row = [outcomes(program, k) for k in ('SC', 'TSO', 'weak')]
        print(f'{name.rstrip():16}{" ".join(map(str, asked)):>14}' + ''.join(f'{("yes" if asked in r else "never") + f" ({len(r)})":>14}' for r in row))
