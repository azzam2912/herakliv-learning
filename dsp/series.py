# Partial sums: a power series, a slow series, and what Euler computed by hand.
import math

print("e^x at x = 1: terms, sum, error, bound e/(n+1)!")
total, term = 0.0, 1.0
for n in range(0, 11):
    total += term
    if n % 2 == 0:
        bound = math.e / math.factorial(n + 1)
        print(f"{n:3d}  {total:.9f}  {math.e - total:.2e}  {bound:.2e}")
    term /= n + 1

print("sum of 1/k^2 (exact pi^2/6 = %.6f)" % (math.pi ** 2 / 6))
for n in (10, 100, 1000):
    s = math.fsum(1 / k ** 2 for k in range(1, n + 1))
    print(f"{n:5d}  {s:.6f}  with tail 1/n - 1/(2n^2): {s + 1 / n - 1 / (2 * n * n):.6f}")

print("harmonic sum 1 + 1/2 + ... + 1/n, minus ln n")
for n in (10, 1000, 100000):
    s = math.fsum(1 / k for k in range(1, n + 1))
    print(f"{n:7d}  {s:9.6f}  {s - math.log(n):.6f}")
