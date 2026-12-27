"""A wire with N equal barriers at random distances: adding probabilities against adding amplitudes. Pure Python."""
from cmath import exp as cexp
from math import exp, log, pi, sqrt
from random import Random

T1 = 0.8                                        # transmission of one barrier
R1 = 1 - T1


def incoherent(n):
    """Echoes between barriers add as probabilities: (1 - T) / T adds up."""
    return 1 / (1 + n * R1 / T1)


def coherent(n, rng):
    """Echoes add as amplitudes, with a random phase between neighbouring barriers."""
    t, r = sqrt(T1), -sqrt(R1)                  # barrier number one; r is seen from the right
    for _ in range(n - 1):
        turn = cexp(1j * rng.uniform(0, 2 * pi))
        loop = 1 - r * sqrt(R1) * turn * turn   # one round trip between the two parts
        t, r = t * sqrt(T1) * turn / loop, -sqrt(R1) + T1 * r * turn * turn / loop
    return abs(t) ** 2


rng = Random(3)
print("barriers   probabilities   amplitudes: mean T   exp(mean ln T)   T1^N")
for n in (1, 2, 5, 10, 20, 40):
    ts = [coherent(n, rng) for _ in range(20000 if n <= 10 else 5000)]
    typical = exp(sum(log(t) for t in ts) / len(ts))
    print(f"{n:8d} {incoherent(n):15.4f} {sum(ts) / len(ts):20.4f} {typical:16.4f} {T1 ** n:10.4f}")
