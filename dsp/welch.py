# Three spectra of the same noise: one long periodogram, Bartlett's average, Welch's average.
import cmath
import math
import random

N = 16384
random.seed(9)


def fft(x):
    if len(x) == 1:
        return x
    even, odd = fft(x[0::2]), fft(x[1::2])
    half = len(x) // 2
    turned = [cmath.exp(-2j * math.pi * k / len(x)) * odd[k] for k in range(half)]
    return [e + t for e, t in zip(even, turned)] + [e - t for e, t in zip(even, turned)]


def spectrum(x, size, step, window):
    """Average of |FFT|^2 over pieces of the given size, scaled so that white noise of variance 1 gives 1."""
    power = sum(w * w for w in window)
    pieces = [x[s : s + size] for s in range(0, len(x) - size + 1, step)]
    total = [0.0] * (size // 2)
    for piece in pieces:
        for k, v in enumerate(fft([w * a for w, a in zip(window, piece)])[: size // 2]):
            total[k] += abs(v) ** 2 / power
    return [t / len(pieces) for t in total], len(pieces)


# white noise through 1 / (1 - 1.6 z^-1 + 0.9 z^-2): a resonance near 0.09 cycles per sample
a, b, x = 0.0, 0.0, []
for n in range(N + 500):
    a, b = 1.6 * a - 0.9 * b + random.gauss(0, 1), a
    if n >= 500:
        x.append(a)


def truth(f):
    z = cmath.exp(-2j * math.pi * f)
    return 1 / abs(1 - 1.6 * z + 0.9 * z * z) ** 2


L = 256
flat = [1.0] * L
hann = [0.5 - 0.5 * math.cos(2 * math.pi * i / L) for i in range(L)]
ways = [
    ("one periodogram", spectrum(x, N, N, [1.0] * N), N),
    ("Bartlett", spectrum(x, L, L, flat), L),
    ("Welch, Hann, half overlap", spectrum(x, L, L // 2, hann), L),
]
print(f"{'':27s}pieces  spread   at the dip (f = 0.5)")
for name, (S, count), size in ways:
    ratio = [S[k] / truth(k / size) for k in range(1, size // 2)]
    mean = sum(ratio) / len(ratio)
    spread = math.sqrt(sum((r - mean) ** 2 for r in ratio) / len(ratio))
    far = [S[k] / truth(k / size) for k in range(int(0.45 * size), size // 2)]
    print(f"{name:27s}{count:5d}   {spread:.3f}    {sum(far) / len(far):.3f}")
