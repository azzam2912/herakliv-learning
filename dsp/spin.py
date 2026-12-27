# Angular momentum from the ladder alone: build the matrices of any j, then add two of them.
from math import comb, cos, pi, sin, sqrt


def ladder(j2):
    """J_z (diagonal) and J_+ (above the diagonal) for j = j2/2, in units of hbar, from m = j down to -j."""
    j = j2 / 2
    m = [j - i for i in range(j2 + 1)]
    return m, [sqrt(j * (j + 1) - x * (x + 1)) for x in m[1:]]


def add(a2, b2):
    """J^2 of two angular momenta together, on the states (m_a, m_b)."""
    (ma, ua), (mb, ub) = ladder(a2), ladder(b2)
    index = {(i, k): i * len(mb) + k for i in range(len(ma)) for k in range(len(mb))}
    J2 = [[0.0] * len(index) for _ in index]
    fixed = a2 / 2 * (a2 / 2 + 1) + b2 / 2 * (b2 / 2 + 1)
    for (i, k), n in index.items():
        J2[n][n] = fixed + 2 * ma[i] * mb[k]
        if i > 0 and k < len(mb) - 1:  # J_a+ J_b-, and its mirror image
            other = index[(i - 1, k + 1)]
            J2[other][n] = J2[n][other] = ua[i - 1] * ub[k]
    return J2


def eigenvalues(A):
    """Jacobi: turn away the off-diagonal numbers of a symmetric matrix, two at a time."""
    A = [row[:] for row in A]
    n = len(A)
    for _ in range(30):
        for p in range(n):
            for q in range(p + 1, n):
                if abs(A[p][q]) < 1e-14:
                    continue
                t = (A[q][q] - A[p][p]) / (2 * A[p][q])
                t = (1 if t >= 0 else -1) / (abs(t) + sqrt(t * t + 1))
                c = 1 / sqrt(t * t + 1)
                s = t * c
                for k in range(n):
                    A[k][p], A[k][q] = c * A[k][p] - s * A[k][q], s * A[k][p] + c * A[k][q]
                for k in range(n):
                    A[p][k], A[q][k] = c * A[p][k] - s * A[q][k], s * A[p][k] + c * A[q][k]
    return sorted(A[i][i] for i in range(n))


print("j1   j2   J that appear (how many states each)")
for a2, b2 in ((1, 1), (2, 1), (2, 2), (3, 2)):
    found = {}
    for x in eigenvalues(add(a2, b2)):
        J = (sqrt(1 + 4 * abs(x)) - 1) / 2
        found[round(J, 6)] = found.get(round(J, 6), 0) + 1
    print(f"{a2 / 2:<4} {b2 / 2:<4} " + "  ".join(f"{J:g} ({n})" for J, n in found.items()))

print()
print("spin j pointing 60 degrees from z: mean and spread of m/j")
half = pi / 6
for j2 in (1, 4, 20, 100):
    P = [comb(j2, k) * cos(half) ** (2 * (j2 - k)) * sin(half) ** (2 * k) for k in range(j2 + 1)]
    m = [(j2 - 2 * k) / j2 for k in range(j2 + 1)]
    mean = sum(p * x for p, x in zip(P, m))
    print(f"j = {j2 / 2:<5} {mean:.4f}  {sqrt(sum(p * x * x for p, x in zip(P, m)) - mean ** 2):.4f}")
