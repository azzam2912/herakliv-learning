# Elimination with and without row swaps, and a matrix that no algorithm can save.
def solve(A, b, swap):
    n = len(b)
    M = [row[:] + [c] for row, c in zip(A, b)]
    for k in range(n):
        if swap:
            p = max(range(k, n), key=lambda i: abs(M[i][k]))
            M[k], M[p] = M[p], M[k]
        for i in range(k + 1, n):
            m = M[i][k] / M[k][k]
            for j in range(k, n + 1):
                M[i][j] -= m * M[k][j]
    x = [0.0] * n
    for i in reversed(range(n)):
        t = M[i][n]
        for j in range(i + 1, n):
            t -= M[i][j] * x[j]
        x[i] = t / M[i][i]
    return x


A, b = [[1e-20, 1.0], [1.0, 1.0]], [1.0, 2.0]
print("without swaps:", solve(A, b, False))
print("with swaps:   ", solve(A, b, True))

print("Hilbert matrix, true x = (1, ..., 1):")
for n in (4, 8, 12):
    H = [[1 / (i + j + 1) for j in range(n)] for i in range(n)]
    ones = []
    for row in H:
        t = 0.0
        for h in row:
            t += h
        ones.append(t)
    x = solve(H, ones, True)
    worst = max(abs(v - 1) for v in x)
    digits = sum(worst < 0.5 * 10.0 ** -d for d in range(1, 17))
    print(f"  n = {n:2d}: about {digits} correct decimals")
