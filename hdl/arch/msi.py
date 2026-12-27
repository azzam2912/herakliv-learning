"""Visits every state that three caches and a directory can reach with one line of memory, for the MSI protocol.
Messages between two parties may overtake each other, except on the way from the directory to one cache."""
import sys

CACHES = range(3)
BUG = 'bug' in sys.argv                             # the directory does not wait for the readers
OVERTAKE = 'overtake' in sys.argv                   # replies to one cache may arrive in any order
#   cache states:  I, S, M      and waiting: IS (asked to read), IM (asked to write)
#   directory:     ('free', owner or None, sharers)   or   ('busy', who, wants, still waited for)


def start():
    return ('I',) * 3, ('free', None, frozenset()), (), ((),) * 3


def steps(state):
    """All (what happened, next state). Requests to the directory are an unordered bag, replies are one queue per cache."""
    cache, home, bag, down = state
    put = lambda t, i, v: t[:i] + (v,) + t[i + 1:]
    def tell(q, who, what):
        return put(q, who, q[who] + (what,))
    for c in CACHES:
        if cache[c] == 'I':
            yield f'cache {c} asks to read', (put(cache, c, 'IS'), home, tuple(sorted(bag + (('read', c),))), down)
        if cache[c] in 'IS' and len(cache[c]) == 1:
            yield f'cache {c} asks to write', (put(cache, c, 'IM'), home, tuple(sorted(bag + (('write', c),))), down)
        for k in range(len(down[c]) if OVERTAKE else min(1, len(down[c]))):
            what, rest = down[c][k], put(down, c, down[c][:k] + down[c][k + 1:])
            if what in 'SM':
                yield f'cache {c} receives the line ({what})', (put(cache, c, what), home, bag, rest)
            else:                                   # 'to S' or 'to I': give the line back and confirm
                now = cache[c] if cache[c] in ('IS', 'IM') else what[-1]
                yield f'cache {c} is told to go to {what[-1]}', (put(cache, c, now), home, tuple(sorted(bag + (('ack', c),))), rest)
    for k, (what, c) in enumerate(bag):
        left = bag[:k] + bag[k + 1:]
        if what == 'ack' and home[0] == 'busy' and c in home[3]:
            _, who, wants, waiting = home
            waiting = waiting - {c}
            yield f'directory hears from cache {c}', finish(cache, who, wants, waiting, left, down, home)
        if what != 'ack' and home[0] == 'free':
            _, owner, sharers = home
            if what == 'read':
                tell_whom, order = ({owner} if owner not in (None, c) else set()), 'to S'
                keep = frozenset(sharers | ({owner} if owner not in (None, c) else set()))
            else:
                tell_whom, order, keep = (sharers | {owner}) - {None, c}, 'to I', frozenset()
            q = down
            for t in sorted(tell_whom):
                q = tell(q, t, order)
            waiting = frozenset() if BUG and what == 'write' and owner is None else frozenset(tell_whom)
            yield f'directory starts the {what} of cache {c}', finish(cache, c, (what, keep), waiting, left, q, None)


def finish(cache, who, wants, waiting, bag, down, home):
    """Grant the request once nobody else has to answer."""
    if waiting:
        return cache, ('busy', who, wants, waiting), bag, down
    what, keep = wants
    letter = 'S' if what == 'read' else 'M'
    q = down[:who] + (down[who] + (letter,),) + down[who + 1:]
    return cache, ('free', None, keep | {who}) if what == 'read' else ('free', who, frozenset()), bag, q


def wrong(state):
    cache = state[0]
    return cache.count('M') > 1 or 'M' in cache and 'S' in cache


def explore():
    seen, layer, rounds = {start(): None}, [start()], 0
    while layer:
        rounds, after = rounds + 1, []
        for s in layer:
            moves = list(steps(s))
            if wrong(s) or not moves:
                return seen, s, rounds
            for what, t in moves:
                if t not in seen:
                    seen[t] = (what, s)
                    after.append(t)
        layer = after
    return seen, None, rounds - 1


if __name__ == '__main__':
    seen, bad, depth = explore()
    if bad is None:
        print(f'{len(seen)} states, the farthest {depth} steps from the start')
        print('never a writer next to another copy, and never stuck')
    else:
        trail, s = [], bad
        while seen[s]:
            trail.append(seen[s][0])
            s = seen[s][1]
        print(f'after {len(seen)} states: caches hold {" ".join(bad[0])}')
        for n, line in enumerate(reversed(trail), 1):
            print(f'{n:2} {line}')
