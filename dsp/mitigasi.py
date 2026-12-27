# Zero-noise extrapolation on a small noisy machine: an Ising chain in Trotter steps, by density matrices.
import random
from math import cos, sin, sqrt

N, STEPS, DIM = 4, 6, 16
random.seed(20)

def apply(rho, U, qs):
    """U rho U† for a gate U (a list of rows) on the qubits qs."""
    k = len(qs); masks = [1 << (N - 1 - q) for q in qs]; every = sum(masks)
    def side(M, W):
        out = [row[:] for row in M]
        for base in range(DIM):
            if base & every:
                continue
            idx = [base + sum(m for j, m in enumerate(masks) if (s >> (k - 1 - j)) & 1) for s in range(1 << k)]
            for c in range(DIM):
                v = [M[i][c] for i in idx]
                for r, i in enumerate(idx):
                    out[i][c] = sum(W[r][s] * v[s] for s in range(1 << k))
        return out
    A = side(rho, U)
    B = side([[A[j][i].conjugate() for j in range(DIM)] for i in range(DIM)], U)
    return [[B[j][i].conjugate() for j in range(DIM)] for i in range(DIM)]

def depolarise(rho, qs, p):
    """With probability p, replace the qubits qs by pure noise."""
    every = sum(1 << (N - 1 - q) for q in qs); spots = [s for s in range(DIM) if s & every == s]
    out = [[(1 - p) * x for x in row] for row in rho]
    for a in range(DIM):
        for b in range(DIM):
            if a & every == b & every:
                rest = sum(rho[(a & ~every) | s][(b & ~every) | s] for s in spots)
                out[a][b] += p * rest / len(spots)
    return out

RX = lambda t: [[cos(t / 2), -1j * sin(t / 2)], [-1j * sin(t / 2), cos(t / 2)]]
ZZ = lambda t: [[complex(cos(t / 2), (-1 if s in (0, 3) else 1) * sin(t / 2)) if r == s else 0 for s in range(4)] for r in range(4)]

def magnet(scale, p1=0.001, p2=0.01):
    """Average Z after the circuit, with every error rate multiplied by scale."""
    rho = [[1.0 + 0j if a == b == 0 else 0j for b in range(DIM)] for a in range(DIM)]
    for _ in range(STEPS):
        for q in range(N):
            rho = depolarise(apply(rho, RX(0.4), [q]), [q], 1 - (1 - p1) ** scale)
        for q in range(N - 1):
            rho = depolarise(apply(rho, ZZ(0.6), [q, q + 1]), [q, q + 1], 1 - (1 - p2) ** scale)
    return sum(rho[a][a].real * (N - 2 * bin(a).count('1')) / N for a in range(DIM))

exact = magnet(0)
scales = (1, 2, 3)
clean = [magnet(s) for s in scales]
print(f'no noise          {exact:.4f}')
for s, m in zip(scales, clean):
    print(f'noise x{s}          {m:.4f}   error {m - exact:+.4f}')
rich = 3 * clean[0] - 3 * clean[1] + clean[2]
line = 2 * clean[0] - clean[1]
expo = clean[0] ** 2 / clean[1]
print(f'line (1,2)        {line:.4f}   error {line - exact:+.4f}')
print(f'parabola (1,2,3)  {rich:.4f}   error {rich - exact:+.4f}')
print(f'exponential (1,2) {expo:.4f}   error {expo - exact:+.4f}')

# The price: the same estimates from a finite number of shots.
def shots(mean, n):
    return random.gauss(mean, sqrt((1 - mean ** 2) / n))
for n in (1000, 100000):
    raw, better = [], []
    for _ in range(2000):
        m = [shots(x, n / 3) for x in clean]
        raw.append(shots(clean[0], n) - exact); better.append(3 * m[0] - 3 * m[1] + m[2] - exact)
    rms = lambda xs: sqrt(sum(x * x for x in xs) / len(xs))
    print(f'{n:6d} shots: rms error {rms(raw):.4f} raw, {rms(better):.4f} with the parabola')
