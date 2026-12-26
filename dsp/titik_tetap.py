"""A 16-bit fixed-point FFT: overflow, and scaling by a half in every stage. Pure Python."""
from cmath import exp, pi
from math import log10
from random import Random
from fft import fft

TOP = 2**15


def fixed_fft(x, scale):
    """x holds pairs of 16-bit integers. Returns the spectrum and how often a value had to be clipped."""
    N = len(x)
    bits = N.bit_length() - 1
    X = [x[int(format(i, f"0{bits}b")[::-1], 2)] for i in range(N)]
    clipped = 0

    def fit(v):
        nonlocal clipped
        v = (v + 1) >> 1 if scale else v
        if not -TOP <= v < TOP:
            clipped += 1
        return max(-TOP, min(TOP - 1, v))

    half = 1
    while half < N:
        for k in range(half):
            w = exp(-1j * pi * k / half)
            c, s = min(TOP - 1, round(w.real * TOP)), round(w.imag * TOP)
            for i in range(k, N, 2 * half):
                (ar, ai), (br, bi) = X[i], X[i + half]
                tr = (br * c - bi * s + TOP // 2) >> 15
                ti = (br * s + bi * c + TOP // 2) >> 15
                X[i], X[i + half] = (fit(ar + tr), fit(ai + ti)), (fit(ar - tr), fit(ai - ti))
        half *= 2
    return X, clipped


rng = Random(5)
print("   N   clipped without scaling   SNR with a half per stage")
for N in (16, 64, 256, 1024):
    x = [(rng.randint(-20000, 20000), rng.randint(-20000, 20000)) for _ in range(N)]
    exact = fft([complex(*v) for v in x])[0]
    _, clipped = fixed_fft(x, False)
    X, none = fixed_fft(x, True)
    noise = sum(abs(complex(*a) - b / N) ** 2 for a, b in zip(X, exact))
    print(f"{N:5d}  {clipped:16d}   {10 * log10(sum(abs(b / N) ** 2 for b in exact) / noise):20.1f} dB" + ("" if none == 0 else "  clipped!"))
