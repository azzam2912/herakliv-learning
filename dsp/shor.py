# Shor's algorithm with every amplitude kept in memory: superpose x, compute a^x mod N, Fourier transform x.
import cmath
from math import gcd, pi


def fft(v):
    if len(v) == 1:
        return v
    even, odd = fft(v[::2]), fft(v[1::2])
    turn = [cmath.exp(2j * pi * k / len(v)) * o for k, o in enumerate(odd)]
    return [e + t for e, t in zip(even, turn)] + [e - t for e, t in zip(even, turn)]


def readings(a, n, t):
    """Chance of every reading k of the t-bit register."""
    size = 2 ** t
    chance = [0.0] * size
    values = [pow(a, x, n) for x in range(size)]
    for value in set(values):  # one branch per content of the second register
        branch = fft([1.0 if v == value else 0.0 for v in values])
        for k, z in enumerate(branch):
            chance[k] += abs(z) ** 2 / size ** 2
    return chance


def denominator(k, size, n):
    """Largest denominator below n among the continued fractions of k / size."""
    q0, q1, num, den = 0, 1, k, size
    num, den = den, num  # k / size < 1: the first part is 0
    while den:
        part = num // den
        num, den = den, num - part * den
        if part * q1 + q0 >= n:
            break
        q0, q1 = q1, part * q1 + q0
    return q1


for n, a, t in [(15, 7, 8), (21, 2, 9), (91, 3, 13)]:
    size = 2 ** t
    chance = readings(a, n, t)
    order = next(r for r in range(1, n) if pow(a, r, n) == 1)
    top = sorted(range(size), key=lambda k: (-round(chance[k], 9), k))[:order]
    good = sum(p for k, p in enumerate(chance) if denominator(k, size, n) == order)
    half = pow(a, order // 2, n)
    print(f"N = {n}, a = {a}, {t} bits: order {order}")
    print("  likeliest readings:", *sorted(top)[:6])
    print(f"  chance that one reading gives the order: {good:.4f}")
    print(f"  {a}^{order // 2} = {half} mod {n}, factors {gcd(half - 1, n)} and {gcd(half + 1, n)}")
