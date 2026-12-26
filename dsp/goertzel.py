"""Decoding telephone keys with the Goertzel algorithm. Pure Python."""
from math import cos, pi, sin
from random import Random

LOW, HIGH = (697, 770, 852, 941), (1209, 1336, 1477, 1633)
KEYS = ("123A", "456B", "789C", "*0#D")
FS, N = 8000, 205


def power(x, f):
    """|X(f)|^2 with one real multiplication per sample."""
    c = 2 * cos(2 * pi * f / FS)
    s1 = s2 = 0.0
    for v in x:
        s1, s2 = v + c * s1 - s2, s1
    return s1 * s1 + s2 * s2 - c * s1 * s2


def decode(x):
    row = max(range(4), key=lambda i: power(x, LOW[i]))
    column = max(range(4), key=lambda i: power(x, HIGH[i]))
    return KEYS[row][column]


rng = Random(2)
dialled = "0218*55#"
heard = ""
for key in dialled:
    row = next(i for i in range(4) if key in KEYS[i])
    f1, f2 = LOW[row], HIGH[KEYS[row].index(key)]
    p = rng.uniform(0, 2 * pi)
    tone = [sin(2 * pi * f1 * n / FS + p) + sin(2 * pi * f2 * n / FS) + rng.gauss(0, 1) for n in range(N)]
    heard += decode(tone)
print("dialled", dialled)
print("heard  ", heard, " (tones and noise of equal power)")

key5 = [sin(2 * pi * 770 * n / FS) + sin(2 * pi * 1336 * n / FS) for n in range(N)]
print("key 5, relative power:")
print("  ".join(f"{f}:{power(key5, f) / power(key5, 770):.3f}" for f in LOW + HIGH))
