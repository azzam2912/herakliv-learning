"""A vector machine and a machine that switches threads, clock by clock."""
import random


def daxpy(n, longest=64, chain=True, setup=15, start=None):
    """y += a x in strips. Each vector unit takes its start-up time, then one element per clock. One memory port for each of load, load, store."""
    start = start or {'load': 12, 'mul': 7, 'add': 6, 'store': 12}
    clock = 0
    while n > 0:
        # A short strip first, so that all others are full.
        v = n % longest or longest
        n -= v
        clock += setup
        first, last = {}, {}
        for op, needs in (('load', []), ('mul', ['load']), ('add', ['mul']), ('store', ['add'])):
            go = max([clock] + [first[d] if chain else last[d] for d in needs])
            first[op], last[op] = go + start[op], go + start[op] + v
        clock = max(last.values())
    return clock


def threads(n, run=20, wait=100, switch=0, clocks=200000, fixed=False, seed=1):
    """Share of clocks with useful work: each thread runs about `run` clocks, then waits about `wait` for memory."""
    r = random.Random(seed)
    span = lambda mean: mean if fixed else 1 + int(r.expovariate(1 / (mean - .5)))
    ready, clock, useful = [0] * n, 0, 0
    while clock < clocks:
        t = min(range(n), key=ready.__getitem__)
        clock = max(clock, ready[t])
        work = span(run)
        clock, useful = clock + work, useful + work
        ready[t] = clock + span(wait)
        clock += switch
    return useful / clock


if __name__ == '__main__':
    print('y += a x: clocks per element')
    print('  elements        ' + ''.join(f'{n:8}' for n in (1, 10, 64, 65, 1000)))
    for text, chain in (('one by one', False), ('chained', True)):
        print(f'  {text:16}' + ''.join(f'{daxpy(n, chain=chain) / n:8.2f}' for n in (1, 10, 64, 65, 1000)))
    print('useful clocks in percent, 20 of work and 100 of waiting')
    print('  threads         ' + ''.join(f'{n:8}' for n in (1, 2, 4, 6, 8, 12)))
    for text, how in (('exact times', dict(fixed=True)), ('random times', {}), ('  5 to switch', dict(switch=5))):
        print(f'  {text:16}' + ''.join(f'{100 * threads(n, **how):8.1f}' for n in (1, 2, 4, 6, 8, 12)))
