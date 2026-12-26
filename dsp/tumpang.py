"""Filtering a long signal in blocks: overlap-add and overlap-save. Pure Python."""
from random import Random
from fft import fft


def ifft(X):
    N = len(X)
    return [v.conjugate() / N for v in fft([v.conjugate() for v in X])[0]]


def circular(x, h, N):
    pad = lambda v: list(v) + [0] * (N - len(v))
    return [v.real for v in ifft([a * b for a, b in zip(fft(pad(x))[0], fft(pad(h))[0])])]


def direct(x, h):
    y = [0.0] * (len(x) + len(h) - 1)
    for k, a in enumerate(x):
        for m, b in enumerate(h):
            y[k + m] += a * b
    return y


def overlap_add(x, h, N):
    step = N - len(h) + 1
    y = [0.0] * (len(x) + len(h) - 1 + N)
    for s in range(0, len(x), step):
        for i, v in enumerate(circular(x[s:s + step], h, N)):
            y[s + i] += v                    # tails overlap and are added
    return y[:len(x) + len(h) - 1]


def overlap_save(x, h, N):
    P = len(h)
    step = N - P + 1
    x = [0.0] * (P - 1) + list(x) + [0.0] * N
    y = []
    for s in range(0, len(x) - N + 1, step):
        y += circular(x[s:s + N], h, N)[P - 1:]          # the first P - 1 are wrong: drop them
    return y


print("circular, N = 4:", [round(v, 6) + 0.0 for v in circular([1, 2, 3, 4], [1, 1, 1], 4)])
print("circular, N = 8:", [round(v, 6) + 0.0 for v in circular([1, 2, 3, 4], [1, 1, 1], 8)])
rng = Random(3)
x = [rng.gauss(0, 1) for _ in range(1000)]
h = [rng.gauss(0, 1) for _ in range(33)]
y = direct(x, h)
for name, f in (("overlap-add ", overlap_add), ("overlap-save", overlap_save)):
    print(name, "agrees:", max(abs(a - b) for a, b in zip(y, f(x, h, 128))) < 1e-10)
