# The SVD of a small picture, one singular value at a time (power method on A^T A).
H, W = 24, 48


def picture(y, x):
    frame = 2 <= y <= 21 and 2 <= x <= 45 and not (4 <= y <= 19 and 4 <= x <= 43)
    bar = 7 <= y <= 16 and 8 <= x <= 13
    disc = (y - 11.5) ** 2 + ((x - 29) / 2) ** 2 <= 36
    return 1.0 if frame or bar or disc else 0.0


def times(A, v):
    return [sum(a * b for a, b in zip(row, v)) for row in A]


def largest(A):
    """Largest singular value of A with its vectors: s, u, v."""
    At = [list(c) for c in zip(*A)]
    v = [1.0 + i / len(At) for i in range(len(At))]
    for _ in range(3000):
        v = times(At, times(A, v))
        size = sum(x * x for x in v) ** 0.5
        v = [x / size for x in v]
    u = times(A, v)
    s = sum(x * x for x in u) ** 0.5
    return s, [x / s for x in u], v


A = [[picture(y, x) for x in range(W)] for y in range(H)]
total = sum(a * a for row in A for a in row)
rest = [row[:] for row in A]
approx = [[0.0] * W for _ in range(H)]
kept = 0.0
for k in range(1, 7):
    s, u, v = largest(rest)
    kept += s * s
    for y in range(H):
        for x in range(W):
            part = s * u[y] * v[x]
            approx[y][x] += part
            rest[y][x] -= part
    print(f"rank {k}: sigma = {s:5.2f}, energy kept {100 * kept / total:5.1f}%, numbers stored {k * (H + W + 1)}")
    if k in (1, 3, 6):
        for y in range(2, H - 2, 2):
            print("  " + "".join(" .:+#"[min(4, max(0, int(4 * a + 0.45)))] for a in approx[y]).rstrip())
