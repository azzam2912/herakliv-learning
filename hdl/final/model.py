# The reference for the spectrum engine: the same whole-number arithmetic, bit for bit, and the exact
# transform to compare it with. model.py budget prints the error budget; check.py plays it against the design.
import cmath, math, random, sys
N = 1024
QUARTER = [round(16384 * math.cos(2 * math.pi * i / N)) for i in range(256)]

def cosine(k):
    k %= N; q, r = divmod(k, 256)
    if r == 0: return [16384, 0, -16384, 0][q]
    return [QUARTER[r], -QUARTER[256 - r], -QUARTER[r], QUARTER[256 - r]][q]
COS = [cosine(k) for k in range(N)]; SIN = [cosine(k - 256) for k in range(N)]
FLIP = [int(f'{j:010b}'[::-1], 2) for j in range(N)]

def narrow(y):                                        # y / 2^15, halfway goes to even
    near = (y + 16384) >> 15
    return near - (near & 1) if y & 32767 == 16384 else near

def frame(x):                                         # 1024 samples -> the 1024 numbers in memory
    v = [None] * N
    for n in range(N): v[FLIP[n]] = (narrow((x[n] << 14) - x[n] * COS[n]), 0)
    for s in range(10):
        for j in range(512):
            low = (1 << s) - 1; p = (j & ~low) << 1 | j & low; q = p | 1 << s; k = (j & low) << 9 - s
            (ar, ai), (br, bi) = v[p], v[q]; c, d = COS[k], SIN[k]
            pr, pi = br * c + bi * d, bi * c - br * d
            v[p] = narrow((ar << 14) + pr), narrow((ai << 14) + pi)
            v[q] = narrow((ar << 14) - pr), narrow((ai << 14) - pi)
    return v

def height(re, im):
    power = re * re + im * im
    if power < 8: return power.bit_length() * 8 - 8 + ((power << 3 >> power.bit_length() - 1) & 7) if power else 0
    top = power.bit_length() - 1
    return 8 * top + (power >> top - 3 & 7)

def exact(x):                                         # the same transform without rounding, divided by 1024
    a = [x[FLIP[n]] * (1 - math.cos(2 * math.pi * FLIP[n] / N)) / 2 + 0j for n in range(N)]; h = 1
    while h < N:
        w = [cmath.exp(-1j * math.pi * k / h) for k in range(h)]
        for i in range(0, N, 2 * h):
            for k in range(h): t = w[k] * a[i + k + h]; a[i + k + h] = (a[i + k] - t) / 2; a[i + k] = (a[i + k] + t) / 2
        h *= 2
    return a

def noise(x):                                         # mean square error of a bin
    return sum(abs(complex(*u) - e) ** 2 for u, e in zip(frame(x), exact(x))) / N

if __name__ == '__main__' and sys.argv[1:] == ['budget']:
    rng = random.Random(1); dB = lambda p: 10 * math.log10(p)
    print('input                     noise per bin    tone above it')
    for name, A, hiss in [('hiss', 0, 300), ('tone 0 dB and hiss', 32467, 300), ('tone -40 dB and hiss', 327.67, 300),
                          ('tone 0 dB', 32767, 0), ('tone -20 dB', 3276.7, 0), ('tone -40 dB', 327.67, 0)]:
        total = 0
        for _ in range(6):
            f, a = rng.uniform(20, 490), rng.uniform(0, 7)
            x = [round(A * math.sin(2 * math.pi * f * n / N + a) + rng.uniform(-hiss, hiss)) for n in range(N)]
            total += noise(x) / 6
        print(f'{name:<24}{total:>10.3f} LSB2' + (f'{dB((A / 4) ** 2 / total):>11.1f} dB' if A else ''))
