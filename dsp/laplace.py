# Capacitance per metre of a square tube (side 3) with a square rod (side 1) in its middle.
# Every free grid point is replaced by the average of its four neighbours until nothing changes.
import math


def capacitance(n):                      # n = grid steps per unit length
    size = 3 * n + 1
    inside = lambda i: n <= i <= 2 * n
    v = [[1.0 if inside(i) and inside(j) else 0.0 for j in range(size)] for i in range(size)]
    w = 2 / (1 + math.sin(math.pi / (3 * n)))        # over-relaxation: overshoot a little to settle faster
    change, rounds = 1.0, 0
    while change > 1e-9:
        change, rounds = 0.0, rounds + 1
        for i in range(1, size - 1):
            for j in range(1, size - 1):
                if inside(i) and inside(j):
                    continue
                step = (v[i - 1][j] + v[i + 1][j] + v[i][j - 1] + v[i][j + 1]) / 4 - v[i][j]
                v[i][j] += w * step
                change = max(change, abs(step))
    # Energy = C/2 for 1 volt, and it is the sum of (difference along each grid edge)^2 / 2.
    c = sum((v[i + 1][j] - v[i][j]) ** 2 + (v[j][i + 1] - v[j][i]) ** 2 for i in range(size - 1) for j in range(size))
    return c, rounds


for n in (4, 8, 16, 32):
    c, rounds = capacitance(n)
    print(f"{n:3d} steps per side: C = {c:.3f} eps0 per metre, {rounds} rounds")
print(f"round cable, b/a = 3: {2 * math.pi / math.log(3):.3f}")
