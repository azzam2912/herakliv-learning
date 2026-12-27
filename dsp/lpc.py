# Linear prediction of a synthetic vowel: Levinson-Durbin finds the resonances of the throat again.
import cmath
import math

RATE = 8000
FORMANTS = [(700, 80), (1200, 100), (2600, 140)]  # frequency and width in Hz, roughly the vowel "a"
PITCH = 80  # samples between two pulses of the vocal cords: 100 Hz

# the throat as an all-pole filter: multiply one quadratic per resonance
A = [1.0]
for f, w in FORMANTS:
    r = math.exp(-math.pi * w / RATE)
    pair = [1.0, -2 * r * math.cos(2 * math.pi * f / RATE), r * r]
    A = [sum(A[i] * pair[n - i] for i in range(len(A)) if 0 <= n - i < 3) for n in range(len(A) + 2)]

x = []
for n in range(1600):
    past = sum(A[k] * x[n - k] for k in range(1, len(A)) if n >= k)
    x.append((1.0 if n % PITCH == 0 else 0.0) - past)
piece = [v * (0.5 - 0.5 * math.cos(2 * math.pi * i / 240)) for i, v in enumerate(x[1000:1240])]  # 30 ms, Hann window
r = [sum(piece[i] * piece[i + m] for i in range(240 - m)) for m in range(11)]


def levinson(r, order):
    """Predictor x[n] = sum a[k] x[n-1-k], reflection coefficients and error power for every order."""
    a, error, steps = [], r[0], []
    for p in range(order):
        k = (r[p + 1] - sum(a[i] * r[p - i] for i in range(p))) / error
        a = [a[i] - k * a[p - 1 - i] for i in range(p)] + [k]
        error *= 1 - k * k
        steps.append((k, error))
    return a, steps


a, steps = levinson(r, 6)
print("order   reflection   error / power")
for p, (k, e) in enumerate(steps, 1):
    print(f"{p:3d}      {k:8.4f}      {e / r[0]:.5f}")


def gain(f):
    z = cmath.exp(-2j * math.pi * f / RATE)
    return 1 / abs(1 - sum(c * z ** (k + 1) for k, c in enumerate(a)))


curve = [gain(f) for f in range(0, 4000, 5)]
peaks = [5 * i for i in range(1, len(curve) - 1) if curve[i - 1] < curve[i] > curve[i + 1]]
print("peaks of the model:", *peaks, "Hz; put in:", *(f for f, _ in FORMANTS), "Hz")
bits = 6 * 6 + 7 + 5
print(f"{240} samples of 8 bits = {240 * 8} bits; {bits} bits for the model, the pitch and the loudness")
