# A quantum computer of a few qubits, simulated with a plain list of amplitudes.
# Qubit 0 is the leftmost bit of the label. First teleportation, then Grover's search.
import cmath
import math
import random

random.seed(1)


def gate(state, u, q, n, control=None):
    out, bit = state[:], 1 << (n - 1 - q)
    for i in range(len(state)):
        if i & bit or (control is not None and not i & 1 << (n - 1 - control)):
            continue
        a, b = state[i], state[i | bit]
        out[i], out[i | bit] = u[0][0] * a + u[0][1] * b, u[1][0] * a + u[1][1] * b
    return out


def measure(state, q, n):
    bit = 1 << (n - 1 - q)
    one = sum(abs(a) ** 2 for i, a in enumerate(state) if i & bit)
    result = int(random.random() < one)
    size = math.sqrt(one if result else 1 - one)
    return result, [a / size if bool(i & bit) == bool(result) else 0 for i, a in enumerate(state)]


h = 1 / math.sqrt(2)
H, X, Z = [[h, h], [h, -h]], [[0, 1], [1, 0]], [[1, 0], [0, -1]]

print("teleportation: message, bits sent, overlap with what arrives")
for theta, phi in ((0.6, 0.0), (1.3, 2.0), (2.5, -1.1)):
    a, b = math.cos(theta / 2), cmath.exp(1j * phi) * math.sin(theta / 2)
    s = [a, 0, 0, 0, b, 0, 0, 0]
    s = gate(gate(s, H, 1, 3), X, 2, 3, control=1)
    s = gate(gate(s, X, 1, 3, control=0), H, 0, 3)
    first, s = measure(s, 0, 3)
    second, s = measure(s, 1, 3)
    if second:
        s = gate(s, X, 2, 3)
    if first:
        s = gate(s, Z, 2, 3)
    k = first * 4 + second * 2
    overlap = abs(a * s[k] + b.conjugate() * s[k + 1]) ** 2
    print(f"  theta {theta:.1f}, phi {phi:4.1f}   {first}{second}   {overlap:.6f}")

n, wanted = 8, 178
s = [1 / math.sqrt(1 << n)] * (1 << n)
print(f"Grover, one of {1 << n}: probability of the wanted entry")
for step in range(1, 25):
    s[wanted] = -s[wanted]
    mean = sum(s) / len(s)
    s = [2 * mean - v for v in s]
    if step in (1, 3, 6, 9, 12, 13, 18, 24):
        print(f"  after {step:2d} steps {s[wanted] ** 2:.4f}")
