"""Loops and calls that count themselves. No packages needed."""
from functools import lru_cache


def bisect(f, a, b, tol):
    """A root of f between a and b, where f changes sign. The sign change stays inside [a, b] all the time."""
    steps = 0
    while (b - a) / 2 > tol:
        m = (a + b) / 2
        if (f(m) > 0) == (f(b) > 0):
            b = m
        else:
            a = m
        steps += 1
    return (a + b) / 2, steps


def gcd(a, b, calls=1):
    return (a, calls) if b == 0 else gcd(b, a % b, calls + 1)


def fib(n):
    """The definition, word for word: (value, number of calls)."""
    if n < 2:
        return n, 1
    (a, p), (b, q) = fib(n - 1), fib(n - 2)
    return a + b, p + q + 1


@lru_cache(maxsize=None)
def memo(n):
    return n if n < 2 else memo(n - 1) + memo(n - 2)


for tol in (1e-3, 1e-6, 1e-12):
    x, steps = bisect(lambda x: x ** 3 - 2, 0, 2, tol)
    print(f"cube root of 2, tolerance {tol:g}: {x:.12f} in {steps} steps")
print()
for pair in ((1071, 462), (832040, 514229), (10 ** 30, 10 ** 30 - 1)):
    print("gcd{} = {}, {} calls".format(pair, *gcd(*pair)))
print()
for n in (10, 20, 25):
    print("fib({}) = {}, {} calls".format(n, *fib(n)))
print("fib(90) =", memo(90), "with a memory:", memo.cache_info().misses, "calls that compute")
print()
print("0.1 + 0.2 == 0.3:", 0.1 + 0.2 == 0.3, "  the difference:", (0.1 + 0.2) - 0.3)
