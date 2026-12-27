"""Every order in which threads can run, tried one by one. A thread is a list of steps; ('P', s) waits on s, ('V', s) signals."""


def explore(threads, sems, start, bad=lambda pc, data: False):
    """Returns (states, deadlocks, states that break the rule). Threads loop forever."""
    names = sorted(sems)
    first = ((0,) * len(threads), tuple(sems[s] for s in names), start)
    seen, todo, stuck, broken = {first}, [first], 0, 0
    while todo:
        pc, count, data = todo.pop()
        broken += bad(pc, data)
        moves = 0
        for i, steps in enumerate(threads):
            kind, what = steps[pc[i]]
            now, new = list(count), data
            if kind in 'PV':
                s = names.index(what)
                now[s] += 1 if kind == 'V' else -1
                if now[s] < 0:
                    continue                                    # this thread sleeps
            else:
                new = what(data)
            moves += 1
            nxt = (pc[:i] + ((pc[i] + 1) % len(steps),) + pc[i + 1:], tuple(now), new)
            if nxt not in seen:
                seen.add(nxt)
                todo.append(nxt)
        stuck += moves == 0
    return len(seen), stuck, broken


def buffer(n, producer, consumer, size=2, lock=1):
    """data = items in the buffer; a put or get takes two steps, so two threads inside at once can be seen."""
    begin, put, get = ('do', lambda k: k), ('do', lambda k: k + 1), ('do', lambda k: k - 1)
    fill = {'work': [begin, put]}, {'work': [begin, get]}
    make = lambda order, w: [step for o in order.split() for step in (w['work'] if o == 'work' else [(o[0], o[2:-1])])]
    threads = [make(producer, fill[0])] * n + [make(consumer, fill[1])] * n
    inside = [threads[i].index(begin) + 1 for i in range(2 * n)]
    rule = lambda pc, k: not 0 <= k <= size or sum(p == w for p, w in zip(pc, inside)) > 1
    return explore(threads, {'free': size, 'items': 0, 'lock': lock}, 0, rule)


def table(n, order):
    """n philosophers with n forks; order(i) gives the two forks of philosopher i in the order they are picked up."""
    eat = ('do', lambda d: d)
    return explore([[('P', order(i)[0]), ('P', order(i)[1]), eat, ('V', order(i)[0]), ('V', order(i)[1])] for i in range(n)], {k: 1 for k in range(n)}, 0)


if __name__ == '__main__':
    print(f'{"two producers, two consumers":34}{"states":>8}{"deadlocks":>11}{"broken":>8}')
    good = 'P(free) P(lock) work V(lock) V(items)', 'P(items) P(lock) work V(lock) V(free)'
    for name, args in {
        'as in the lesson': good, 'lock taken first': ('P(lock) P(free) work V(lock) V(items)', 'P(lock) P(items) work V(lock) V(free)'),
        'no lock': ('P(free) work V(items)', 'P(items) work V(free)'), 'signal before releasing the lock': ('P(free) P(lock) work V(items) V(lock)', 'P(items) P(lock) work V(free) V(lock)'),
    }.items():
        print(f'{name:34}{"{:8}{:11}{:8}".format(*buffer(2, *args))}')
    print(f'\n{"philosophers":34}{"states":>8}{"deadlocks":>11}')
    for n in (2, 3, 4, 5, 6):
        for name, order in {'left fork first': lambda i: (i, (i + 1) % n), 'lower number first': lambda i: tuple(sorted((i, (i + 1) % n)))}.items():
            s, d, _ = table(n, order)
            print(f'{f"{n}, {name}":34}{s:8}{d:11}')
