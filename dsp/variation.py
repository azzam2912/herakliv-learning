# Rayleigh-Ritz for H = p^2/2 + x^4 (hbar = m = 1): the matrix of H on the first n oscillator states.
from math import sqrt


def position(n, w):
    """x on the first n states of an oscillator of frequency w."""
    X = [[0.0] * n for _ in range(n)]
    for k in range(n - 1):
        X[k][k + 1] = X[k + 1][k] = sqrt((k + 1) / (2 * w))
    return X


def times(A, B):
    return [[sum(a * b for a, b in zip(row, col)) for col in zip(*B)] for row in A]


def below(H, E):
    """How many eigenvalues lie below E: the negative pivots of H - E (Sylvester)."""
    A = [[x - (E if i == j else 0) for j, x in enumerate(row)] for i, row in enumerate(H)]
    count = 0
    for k in range(len(A)):
        count += A[k][k] < 0
        for i in range(k + 1, len(A)):
            f = A[i][k] / A[k][k]
            if f:
                A[i] = [a - f * b for a, b in zip(A[i], A[k])]
    return count


def level(H, k):
    lo, hi = 0.0, 1e4
    while hi - lo > 1e-9:
        mid = (lo + hi) / 2
        lo, hi = (lo, mid) if below(H, mid) > k else (mid, hi)
    return lo


W = 6 ** (1 / 3)  # the frequency whose ground state is the best Gaussian
print("states  E0        E1        E2")
for n in (1, 3, 5, 9, 17):
    big = position(n + 4, W)  # four more, so that x^4 is exact on the first n
    X2 = times(big, big)
    X4 = times(X2, X2)
    H = [[X4[i][j] - W * W / 2 * X2[i][j] + (W * (i + 0.5) if i == j else 0) for j in range(n)] for i in range(n)]
    print(f"{n:<7} " + "  ".join(f"{level(H, k):8.5f}" for k in range(min(n, 3))))
