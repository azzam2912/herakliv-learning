"""A radix-2 FFT, checked against the plain DFT. Pure Python."""
from cmath import exp, pi
from random import Random


def dft(x):
    N = len(x)
    return [sum(x[n] * exp(-2j * pi * k * n / N) for n in range(N)) for k in range(N)]


def fft(x):
    """In place, decimation in time. Returns the spectrum and the number of twiddle multiplications."""
    N = len(x)
    X = list(x)
    j = 0
    for i in range(1, N):                    # bit-reversed order, by a counter that carries to the right
        bit = N >> 1
        while j & bit:
            j ^= bit
            bit >>= 1
        j |= bit
        if i < j:
            X[i], X[j] = X[j], X[i]
    multiplications = 0
    half = 1
    while half < N:                          # log2 N stages
        for k in range(half):
            w = exp(-1j * pi * k / half)
            for top in range(k, N, 2 * half):
                t = w * X[top + half]        # the butterfly
                X[top + half] = X[top] - t
                X[top] = X[top] + t
                multiplications += 1
        half *= 2
    return X, multiplications


if __name__ == "__main__":
    tidy = lambda v: complex(round(v.real, 9) + 0.0, round(v.imag, 9) + 0.0)      # + 0.0 turns -0 into 0
    print("fft([1, 2, 3, 4]) =", [tidy(v) for v in fft([1, 2, 3, 4])[0]])
    rng = Random(7)
    print("    N   DFT N^2   FFT (N/2)log2 N   ratio   largest difference")
    for N in (8, 64, 256):
        x = [complex(rng.gauss(0, 1), rng.gauss(0, 1)) for _ in range(N)]
        X, count = fft(x)
        worst = max(abs(a - b) for a, b in zip(X, dft(x)))
        print(f"{N:5d}  {N * N:8d}  {count:16d}  {N * N / count:6.1f}   {'below 1e-10' if worst < 1e-10 else worst}")
