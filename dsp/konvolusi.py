"""Convolution two ways, then an echo. Pure Python: python3 konvolusi.py"""


def convolve(x, h):
    """Each input sample launches a copy of h, scaled by x[k] and moved to k."""
    y = [0] * (len(x) + len(h) - 1)
    for k, xk in enumerate(x):
        for m, hm in enumerate(h):
            y[k + m] += xk * hm
    return y


def multiply(p, q):
    """Coefficients of p(w) * q(w), read off from values at enough points (Lagrange)."""
    from fractions import Fraction
    n = len(p) + len(q) - 1
    value = lambda c, w: sum(ck * w**k for k, ck in enumerate(c))
    total = [Fraction(0)] * n
    for i in range(n):
        basis = [Fraction(value(p, i) * value(q, i))]
        for j in range(n):
            if j != i:  # basis *= (w - j) / (i - j)
                basis = [(a - j * b) / (i - j) for a, b in zip([0, *basis], [*basis, 0])]
        total = [a + b for a, b in zip(total, basis)]
    return [int(c) for c in total]


x = [1, 2, 3, 4]
h = [1, 1, 1]
print("x * h      =", convolve(x, h))
print("h * x      =", convolve(h, x))
print("polynomial =", multiply(x, h))
print("sums       =", sum(convolve(x, h)), "=", sum(x), "*", sum(h))

echo = [1, 0, 0, 0.5]                # the sound, and half of it 3 samples later
clap = [8, -4, 2]
wet = convolve(clap, echo)
print("with echo  =", wet)

dry = []                             # undo it: y[n] = x[n] + 0.5 x[n-3]
for n, w in enumerate(wet):
    dry.append(w - (0.5 * dry[n - 3] if n >= 3 else 0))
print("echo gone  =", dry)
