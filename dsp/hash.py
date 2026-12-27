"""Chains in a hash table: a fixed function against keys chosen to hurt it, and one drawn at random."""
from math import exp, log
from random import Random

P = 2 ** 61 - 1                                     # a prime
rng = Random(5)


def chains(keys, m, h):
    count = [0] * m
    for k in keys:
        count[h(k)] += 1
    return max(count), sum(c * (c - 1) // 2 for c in count)


def draw(m):
    a, b = rng.randrange(1, P), rng.randrange(P)
    return lambda x: (a * x + b) % P % m


n = m = 1024
sets = {'0, 1, 2, ...': range(n), 'multiples of 1024': range(0, n * m, m), 'random numbers': rng.sample(range(2 ** 40), n)}
print(f'{n} keys, {m} places   x mod m: longest, pairs   random function: longest, pairs (mean of 200)')
for name, keys in sets.items():
    a = chains(keys, m, lambda x: x % m)
    tries = [chains(keys, m, draw(m)) for _ in range(200)]
    print(f'{name:22}{a[0]:19}{a[1]:8}{sum(t[0] for t in tries) / 200:25.1f}{sum(t[1] for t in tries) / 200:8.1f}')
print(f'expected pairs at most n(n-1)/2m = {n * (n - 1) / 2 / m}')


def bloom(bits_per_key, k, n=2000):
    m = bits_per_key * n
    hs = [draw(m) for _ in range(k)]
    keys = rng.sample(range(2 ** 40), 2 * n)
    bits = {h(x) for x in keys[:n] for h in hs}
    return sum(all(h(x) in bits for h in hs) for x in keys[n:]) / n


print('\nBloom filter, 10 bits per key: false positives')
for k in (1, 3, 7, 12):
    print(f'{k:3} functions: measured {bloom(10, k):.4f}, formula {(1 - exp(-k / 10)) ** k:.4f}')
print(f'best k = 10 ln 2 = {10 * log(2):.2f}')
