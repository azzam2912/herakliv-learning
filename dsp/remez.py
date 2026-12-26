"""Optimal (equiripple) FIR low-pass by the Remez exchange. Pure Python."""
from math import cos, log10, pi


def solve(rows):
    """Gaussian elimination with pivoting; each row is [coefficients..., right side]."""
    n = len(rows)
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(rows[r][i]))
        rows[i], rows[p] = rows[p], rows[i]
        for r in range(i + 1, n):
            f = rows[r][i] / rows[i][i]
            rows[r] = [a - f * b for a, b in zip(rows[r], rows[i])]
    x = [0.0] * n
    for i in reversed(range(n)):
        x[i] = (rows[i][n] - sum(rows[i][j] * x[j] for j in range(i + 1, n))) / rows[i][i]
    return x


L, wp, ws = 10, 0.4 * pi, 0.6 * pi                   # 2L + 1 = 21 taps
K = 400
band = [wp * i / K for i in range(K + 1)] + [ws + (pi - ws) * i / K for i in range(K + 1)]
want = lambda w: 1.0 if w <= wp else 0.0
A = lambda a, w: sum(c * cos(k * w) for k, c in enumerate(a))

points = [band[round(i * (len(band) - 1) / (L + 1))] for i in range(L + 2)]
for step in range(1, 30):
    # A(w_i) + (-1)^i d = wanted value, at L + 2 points: L + 1 coefficients and d.
    *a, d = solve([[cos(k * w) for k in range(L + 1)] + [(-1) ** i, want(w)] for i, w in enumerate(points)])
    e = [want(w) - A(a, w) for w in band]
    print(f"step {step}: d = {abs(d):.6f}   largest error {max(map(abs, e)):.6f}")
    if max(map(abs, e)) < abs(d) * 1.0001:
        break
    # The new points: the largest error in each run of equal sign, L + 2 of them.
    runs = []
    for i, v in enumerate(e):
        if runs and (e[runs[-1]] > 0) == (v > 0):
            if abs(v) > abs(e[runs[-1]]):
                runs[-1] = i
        else:
            runs.append(i)
    while len(runs) > L + 2:
        runs.pop(0 if abs(e[runs[0]]) < abs(e[runs[-1]]) else -1)
    points = [band[i] for i in runs]
print(f"{len(points)} alternations for L + 2 = {L + 2}")
print(f"stopband {20 * log10(abs(d)):.1f} dB with {2 * L + 1} taps")
