# Randomised benchmarking of a simulated qubit: random Clifford gates, each followed by the same small error,
# then the one gate that undoes them all. The decay with length gives the error per gate.
import math
import random

random.seed(2)


def turn(axis, angle):
    # Rotation matrix of the Bloch sphere about a unit axis.
    c, s, (x, y, z) = math.cos(angle), math.sin(angle), axis
    return [[c + x * x * (1 - c), x * y * (1 - c) - z * s, x * z * (1 - c) + y * s],
            [y * x * (1 - c) + z * s, c + y * y * (1 - c), y * z * (1 - c) - x * s],
            [z * x * (1 - c) - y * s, z * y * (1 - c) + x * s, c + z * z * (1 - c)]]


def times(a, b):
    return [[sum(a[i][k] * b[k][j] for k in range(3)) for j in range(3)] for i in range(3)]


quarter = [turn(axis, math.pi / 2) for axis in ((1, 0, 0), (0, 1, 0), (0, 0, 1))]
cliffords = [[[1.0, 0, 0], [0, 1.0, 0], [0, 0, 1.0]]]
for g in cliffords:
    for q in quarter:
        new = [[float(round(v)) for v in row] for row in times(q, g)]
        if new not in cliffords:
            cliffords.append(new)
print("Clifford gates:", len(cliffords))

# The error: a turn too far about x, then relaxation towards |0> (gamma) that also shrinks x and y.
angle, gamma = 0.12, 0.004
root = math.sqrt(1 - gamma)
shrink = [[root, 0, 0], [0, root, 0], [0, 0, 1 - gamma]]
error = times(shrink, turn((1, 0, 0), angle))


def survival(length):
    total = 0.0
    for _ in range(1200):
        v, whole = [0.0, 0.0, 1.0], cliffords[0]
        for step in range(length + 1):
            g = random.choice(cliffords) if step < length else [list(c) for c in zip(*whole)]
            whole = times(g, whole)
            v = [sum(a * b for a, b in zip(row, v)) for row in times(error, g)]
            v[2] += gamma
        total += (1 + v[2]) / 2
    return total / 1200


data = [(m, survival(m)) for m in (1, 20, 50, 100, 200)]
for m, p in data:
    print(f"length {m:3d}   survival {p:.4f}")
decay = (math.log(2 * data[0][1] - 1) - math.log(2 * data[3][1] - 1)) / 99
trace = sum(error[i][i] for i in range(3))
print(f"error per gate from the decay: {(1 - math.exp(-decay)) / 2:.5f}")
print(f"error per gate, exact:         {(1 - trace / 3) / 2:.5f}")
