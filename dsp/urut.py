"""Comparisons of merge sort against the lower bound, and radix sort, which does not compare at all."""
from math import ceil, lgamma, log
from random import Random


def merge_sort(a):
    if len(a) < 2:
        return a, 0
    m = len(a) // 2
    (left, x), (right, y) = merge_sort(a[:m]), merge_sort(a[m:])
    out, i, j, count = [], 0, 0, x + y
    while i < len(left) and j < len(right):
        count += 1
        if right[j] < left[i]:                      # on a tie the left one goes first: stable
            out.append(right[j])
            j += 1
        else:
            out.append(left[i])
            i += 1
    return out + left[i:] + right[j:], count


def radix_sort(a, bits, digit):
    moves = 0
    for shift in range(0, bits, digit):
        start = [0] * (2 ** digit + 1)
        for x in a:
            start[(x >> shift) % 2 ** digit + 1] += 1
        for k in range(2 ** digit):
            start[k + 1] += start[k]
        out = [0] * len(a)
        for x in a:                                 # in order, so equal digits keep their order
            d = (x >> shift) % 2 ** digit
            out[start[d]] = x
            start[d] += 1
        a, moves = out, moves + len(a)
    return a, moves


rng = Random(1)
print('     n  merge sort  log2(n!)  n log2(n)')
for n in (10, 100, 1000, 10000):
    a = [rng.randrange(2 ** 32) for _ in range(n)]
    b, count = merge_sort(a)
    assert b == sorted(a)
    print(f'{n:6}{count:12}{ceil(lgamma(n + 1) / log(2)):10}{n * log(n, 2):11.0f}')
a = [rng.randrange(2 ** 32) for _ in range(10000)]
for digit in (1, 4, 8, 11, 16):
    b, moves = radix_sort(a, 32, digit)
    assert b == sorted(a)
    print(f'radix sort, {digit:2} bits at a time: {moves:6} moves and {ceil(32 / digit) * 2 ** digit:6} counters')
