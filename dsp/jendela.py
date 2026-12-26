"""FIR low-pass by the window method: what each window really delivers. Pure Python."""
from math import cos, log10, pi, sin, sqrt


def bessel0(x):
    total = term = 1.0
    for k in range(1, 40):
        term *= (x / 2 / k) ** 2
        total += term
    return total


M, wc = 50, pi / 2                                   # M + 1 = 51 taps
beta = 5.65
windows = {
    "rectangular": lambda n: 1,
    "Hann": lambda n: 0.5 - 0.5 * cos(2 * pi * n / M),
    "Hamming": lambda n: 0.54 - 0.46 * cos(2 * pi * n / M),
    "Blackman": lambda n: 0.42 - 0.5 * cos(2 * pi * n / M) + 0.08 * cos(4 * pi * n / M),
    "Kaiser 5.65": lambda n: bessel0(beta * sqrt(1 - (2 * n / M - 1) ** 2)) / bessel0(beta),
}
grid = [pi * i / 4000 for i in range(4001)]
print("window        ripple   stopband   transition")
for name, w in windows.items():
    h = [w(n) * (wc / pi if n == M / 2 else sin(wc * (n - M / 2)) / (pi * (n - M / 2))) for n in range(M + 1)]
    A = [h[M // 2] + 2 * sum(h[M // 2 + k] * cos(k * v) for k in range(1, M // 2 + 1)) for v in grid]
    ripple = max(A) - 1
    last = max(i for i, a in enumerate(A) if a >= 1 - ripple)       # leaves the passband
    first = min(i for i, a in enumerate(A) if a <= ripple)          # enters the stopband
    stop = max(abs(a) for a in A[first:])
    print(f"{name:12s}  {ripple:.4f}   {20 * log10(stop):6.1f} dB   {(grid[first] - grid[last]) * M / pi:.2f} pi/M")
