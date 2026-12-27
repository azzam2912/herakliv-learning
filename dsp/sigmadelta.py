# First- and second-order sigma-delta modulators with a one-bit quantiser.
# A slow sine goes in, the bits come out, and we add up the error power that stays inside the signal band.
import cmath
import math

N = 1 << 15


def fft(x):
    if len(x) == 1:
        return x
    even, odd = fft(x[0::2]), fft(x[1::2])
    half = len(x) // 2
    turned = [cmath.exp(-2j * math.pi * k / len(x)) * odd[k] for k in range(half)]
    return [e + t for e, t in zip(even, turned)] + [e - t for e, t in zip(even, turned)]


def modulate(order, x):
    a = b = 0.0
    bits, largest = [], 0.0
    for v in x:
        y = 1.0 if (a if order == 1 else b) >= 0 else -1.0
        bits.append(y)
        b += 0.5 * (a - y) if order == 2 else 0.0
        a += v - y if order == 1 else 0.5 * (v - y)
        largest = max(largest, abs(a), abs(b))
    return bits, largest


def sndr(bits, tone, osr):
    window = [0.5 - 0.5 * math.cos(2 * math.pi * i / N) for i in range(N)]
    power = [abs(v) ** 2 for v in fft([w * y for w, y in zip(window, bits)])[: N // 2 // osr + 1]]
    signal = sum(power[tone - 2 : tone + 3])
    return 10 * math.log10(signal / (sum(power[3:]) - signal))


tone = 37
x = [0.5 * math.sin(2 * math.pi * tone * i / N) for i in range(N)]
print("OSR   order 1    order 2    (dB, half-scale sine)")
runs = [modulate(order, x) for order in (1, 2)]
for osr in (16, 32, 64, 128):
    one, two = (sndr(bits, tone, osr) for bits, _ in runs)
    print(f"{osr:3d}   {one:6.1f}     {two:6.1f}")
print("largest state:", *(f"{largest:.2f}" for _, largest in runs))
