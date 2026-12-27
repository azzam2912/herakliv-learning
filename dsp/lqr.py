"""LQR for a sampled double integrator, by iterating the Riccati equation backwards."""


def times(a, b):
    return [[sum(x * y for x, y in zip(row, col)) for col in zip(*b)] for row in a]


def turn(a):
    return [list(col) for col in zip(*a)]


def riccati(a, b, q, r, p):
    """One step back in time: returns the new cost matrix and the gain."""
    bp = times(turn(b), p)
    room = r + times(bp, b)[0][0]
    gain = [v / room for v in times(bp, a)[0]]
    closed = [[a[i][j] - b[i][0] * gain[j] for j in range(2)] for i in range(2)]
    new = times(times(turn(a), p), closed)
    return [[new[i][j] + q[i][j] for j in range(2)] for i in range(2)], gain


T = 0.1
A = [[1.0, T], [0.0, 1.0]]
B = [[T * T / 2], [T]]
Q = [[4.0 * T, 0.0], [0.0, 0.0]]
R = 1.0 * T

P = Q
print("steps left   k1       k2")
for left in range(1, 201):
    P, K = riccati(A, B, Q, R, P)
    if left in (1, 5, 10, 20, 50, 100, 200):
        print(f"{left:6d}   {K[0]:7.4f}  {K[1]:7.4f}")
print("continuous time:", f"{4 ** 0.5:.4f}", f"{(2 * 4 ** 0.5) ** 0.5:.4f}")
