# Trapezoid and Simpson rules: watch the error as the step halves.
import math


def trapezoid(f, a, b, n):
    h = (b - a) / n
    return h * (f(a) / 2 + sum(f(a + k * h) for k in range(1, n)) + f(b) / 2)


def simpson(f, a, b, n):          # n must be even
    h = (b - a) / n
    odd = sum(f(a + k * h) for k in range(1, n, 2))
    even = sum(f(a + k * h) for k in range(2, n, 2))
    return h / 3 * (f(a) + 4 * odd + 2 * even + f(b))


print("integral of sin x from 0 to pi (exact 2)")
print("   n   trapezoid error   Simpson error")
for n in (4, 8, 16, 32):
    t = trapezoid(math.sin, 0, math.pi, n) - 2
    s = simpson(math.sin, 0, math.pi, n) - 2
    print(f"{n:4d}   {t:15.3e}   {s:13.3e}")

print("integral of sqrt x from 0 to 1 (exact 2/3)")
for n in (4, 8, 16, 32):
    s = simpson(math.sqrt, 0, 1, n) - 2 / 3
    print(f"{n:4d}   {s:13.3e}")
