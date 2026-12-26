"""Quantisation noise of a full-scale sine, with and without dither. Pure Python."""
from math import floor, log10, pi, sin, sqrt
from random import Random


def quantise(v, bits, dither=None):
    step = 2 / 2**bits                      # full scale is -1..1
    if dither:                              # triangular, two steps wide in total
        v += step * (dither.random() - dither.random())
    return step * floor(v / step + 0.5)


def snr(x, y):
    noise = sum((a - b) ** 2 for a, b in zip(x, y))
    return 10 * log10(sum(a * a for a in x) / noise)


N = 50000
x = [sin(2 * pi * 0.1234567 * sqrt(2) * n) for n in range(N)]
print("bits  measured   6.02 b + 1.76")
for bits in (4, 8, 12, 16):
    top = 1 - 2 / 2**bits                   # stay clear of clipping
    s = [top * v for v in x]
    print(f"{bits:4d}  {snr(s, [quantise(v, bits) for v in s]):7.2f}   {6.02 * bits + 1.76:7.2f} dB")

rng = Random(1)
quiet = [0.4 * 2 / 2**8 * v for v in x]     # a sine smaller than half a step
print("quiet sine, 8 bits:   levels used", len({quantise(v, 8) for v in quiet}))
wet = [quantise(v, 8, rng) for v in quiet]
gain = sum(a * b for a, b in zip(quiet, wet)) / sum(a * a for a in quiet)
print(f"with dither:          sine recovered with gain {gain:.2f}")
