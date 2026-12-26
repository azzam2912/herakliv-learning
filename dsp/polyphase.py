"""Decimation by M: filter everything and throw most of it away, or polyphase. Pure Python."""
from random import Random


def plain(x, h, M):
    count, y = 0, []
    for n in range(len(x)):
        total = 0.0
        for k, c in enumerate(h):
            if n >= k:
                total += c * x[n - k]
            count += 1
        if n % M == 0:
            y.append(total)
    return y, count


def polyphase(x, h, M):
    """Branch m filters x[Mn - m] with e_m[k] = h[Mk + m], all at the low rate."""
    branches = [h[m::M] for m in range(M)]
    count, y = 0, []
    for n in range((len(x) + M - 1) // M):
        total = 0.0
        for m, e in enumerate(branches):
            for k, c in enumerate(e):
                i = M * (n - k) - m
                if 0 <= i:
                    total += c * x[i]
                count += 1
        y.append(total)
    return y, count


rng = Random(4)
x = [rng.gauss(0, 1) for _ in range(960)]
h = [rng.gauss(0, 1) for _ in range(48)]
for M in (2, 4, 8):
    (a, slow), (b, fast) = plain(x, h, M), polyphase(x, h, M)
    same = max(abs(p - q) for p, q in zip(a, b)) < 1e-10
    print(f"M = {M}: same output {same}, multiplications {slow} and {fast}, ratio {slow / fast:.0f}")
