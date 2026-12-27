"""Batcher's sorting network: which wires to compare, how many comparators, and how many rounds."""
from math import ceil, factorial, log2


def merge(wires):
    """Comparators that merge two sorted halves."""
    if len(wires) == 2:
        return [tuple(wires)]
    return merge(wires[::2]) + merge(wires[1::2]) + [(wires[i], wires[i + 1]) for i in range(1, len(wires) - 1, 2)]


def sorter(wires):
    if len(wires) == 1:
        return []
    half = len(wires) // 2
    return sorter(wires[:half]) + sorter(wires[half:]) + merge(wires)


def rounds(net, n):
    """Each comparator goes in the first round in which both of its wires are free."""
    ready = [0] * n
    for a, b in net:
        ready[a] = ready[b] = max(ready[a], ready[b]) + 1
    return max(ready)


def sorts(net, n):
    """Tries all 2^n inputs of zeros and ones at once: bit k of word[i] is what wire i gets in case k."""
    every = 2 ** 2 ** n - 1
    word = [every // (2 ** 2 ** i + 1) << 2 ** i for i in range(n)]
    for a, b in net:
        word[a], word[b] = word[a] & word[b], word[a] | word[b]
    return all(word[i] & ~word[i + 1] == 0 for i in range(n - 1))


if __name__ == '__main__':
    print(sorter(list(range(4))))
    print('  n  comparators  at least  rounds  all 0/1 inputs')
    for n in (2, 4, 8, 16, 32, 64):
        net = sorter(list(range(n)))
        print(f'{n:3}{len(net):13}{ceil(log2(factorial(n))):10}{rounds(net, n):8}  {("sorted" if sorts(net, n) else "wrong") if n <= 16 else "not tried"}')
    net = sorter(list(range(16)))
    print('comparators that can be left out of 16:', sum(sorts(net[:i] + net[i + 1:], 16) for i in range(len(net))))
