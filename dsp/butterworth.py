"""Butterworth low-pass of any order, from its poles to running code. Pure Python."""
from cmath import exp
from math import log10, pi, sin, sqrt, tan


def design(order, fc, fs):
    """Sections (b0, b1, b2, a1, a2) by the bilinear transform, prewarped at fc."""
    k = tan(pi * fc / fs)                        # 2/T = 1
    sections = []
    for i in range(1, order // 2 + 1):           # pole pairs
        s = k * exp(1j * pi * (2 * i + order - 1) / (2 * order))
        a = 1 - 2 * s.real + k * k
        sections.append((k * k / a, 2 * k * k / a, k * k / a, 2 * (k * k - 1) / a, (1 + 2 * s.real + k * k) / a))
    if order % 2:                                # the real pole at -k
        sections.append((k / (1 + k), k / (1 + k), 0.0, (k - 1) / (k + 1), 0.0))
    return sections


def run(sections, x):
    """Filter a list of samples, one direct form II section after another."""
    for b0, b1, b2, a1, a2 in sections:
        w1 = w2 = 0.0
        y = []
        for v in x:
            w0 = v - a1 * w1 - a2 * w2
            y.append(b0 * w0 + b1 * w1 + b2 * w2)
            w1, w2 = w0, w1
        x = y
    return x


fs, fc = 8000, 1000
for order in (2, 4):
    print(f"order {order}")
    sections = design(order, fc, fs)
    for s in sections:
        print("  b = %.5f %.5f %.5f   a = 1 %.5f %.5f" % s)
    for f in (500, 1000, 2000, 3000):
        x = [sin(2 * pi * f * n / fs) for n in range(4000)]
        y = run(sections, x)[2000:]              # the transient has died out
        measured = 20 * log10(sqrt(2 * sum(v * v for v in y) / len(y)))
        ratio = tan(pi * f / fs) / tan(pi * fc / fs)
        theory = -10 * log10(1 + ratio ** (2 * order))
        print(f"  {f:4d} Hz  measured {measured:7.2f} dB   formula {theory:7.2f} dB")
