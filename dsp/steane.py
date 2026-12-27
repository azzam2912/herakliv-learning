# The seven-qubit Steane code: read the six checks, repair, and count what goes wrong.
# A Pauli error is a pair of 7-bit numbers: where it flips bits (X part) and where it flips phases (Z part).
from itertools import combinations, product

CHECKS = [0b1010101, 0b0110011, 0b0001111]  # columns 1 to 7 read as binary numbers; used for X and for Z
QUBIT = [1 << (6 - i) for i in range(7)]
PAULI = {"X": (1, 0), "Y": (1, 1), "Z": (0, 1)}


def syndrome(flips):
    """The position of a single flip, straight from the three parities."""
    return sum((bin(flips & c).count("1") % 2) << i for i, c in enumerate(CHECKS))


def broken(flips):
    """After the repair: is a logical flip left over?"""
    s = syndrome(flips)
    if s:
        flips ^= QUBIT[s - 1]
    return bin(flips).count("1") % 2 == 1


def failures(weight):
    bad = 0
    for places in combinations(range(7), weight):
        for kinds in product("XYZ", repeat=weight):
            x = sum(QUBIT[i] * PAULI[k][0] for i, k in zip(places, kinds))
            z = sum(QUBIT[i] * PAULI[k][1] for i, k in zip(places, kinds))
            bad += broken(x) or broken(z)
    return bad


print("flip on qubit 5, checks say:", syndrome(QUBIT[4]))
counts = [failures(w) for w in range(8)]
total = [len(list(combinations(range(7), w))) * 3 ** w for w in range(8)]
for w in range(4):
    print(f"{w} errors: {counts[w]} of {total[w]} patterns are repaired wrongly")
for p in [0.1, 0.05, 0.01, 0.001]:
    fail = sum(c * (p / 3) ** w * (1 - p) ** (7 - w) for w, c in enumerate(counts))
    print(f"p = {p}: the block fails with chance {fail:.3g}")
