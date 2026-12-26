"""Bound states of any potential by shooting: units with hbar = m = 1."""


def shoot(V, E, L, n=4000):
    """Numerov from x = -L to L. Returns (psi at L, number of nodes)."""
    h = 2 * L / n
    k = lambda x: 2 * (E - V(x))              # psi'' = -k(x) psi
    c = h * h / 12
    a, b, nodes = 0.0, 1e-9, 0
    for i in range(1, n):
        x = -L + i * h
        new = (2 * b * (1 - 5 * c * k(x)) - a * (1 + c * k(x - h))) / (1 + c * k(x + h))
        nodes += new * b < 0
        a, b = b, new
        if abs(b) > 1e100:                    # only the shape matters
            a, b = a * 1e-100, b * 1e-100
    return b, nodes


def level(V, n, L, hi):
    """The energy with n nodes: too many nodes means E is too high."""
    lo = 0.0
    while hi - lo > 1e-9:
        mid = (lo + hi) / 2
        if shoot(V, mid, L)[1] > n:
            hi = mid
        else:
            lo = mid
    return (lo + hi) / 2


for name, V, L in [("x^2/2", lambda x: x * x / 2, 8), ("x^4", lambda x: x**4, 4)]:
    print("V =", name)
    for n in range(4):
        print("  n = %d   E = %.5f" % (n, level(V, n, L, 20.0)))
