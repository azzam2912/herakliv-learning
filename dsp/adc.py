# A 10-bit capacitor DAC built from 1024 unit capacitors with 1% spread: binary groups against equal ones.
# DNL and INL in LSB, over many chips.
import math
import random

BITS, SPREAD, CHIPS = 10, 0.01, 200
random.seed(3)


def errors(levels):
    # Straight line through the end points, then step errors and distance from the line.
    lsb = levels[-1] / (len(levels) - 1)
    dnl = [(b - a) / lsb - 1 for a, b in zip(levels, levels[1:])]
    inl = [v / lsb - i for i, v in enumerate(levels)]
    return dnl, inl


def binary(units):
    weights = [sum(units[1 << b : 2 << b]) for b in range(BITS)]
    levels = [0.0]
    for w in weights:
        levels += [v + w for v in levels]
    return levels


def unary(units):
    levels = [0.0]
    for u in units[1:]:
        levels.append(levels[-1] + u)
    return levels


def rms(x):
    return math.sqrt(sum(v * v for v in x) / len(x))


chips = [[random.gauss(1, SPREAD) for _ in range(1 << BITS)] for _ in range(CHIPS)]
middle = (1 << BITS) // 2
print("            DNL at the middle   INL at the middle   worst |DNL|   worst |INL|")
for name, build in (("binary", binary), ("unary", unary)):
    tested = [errors(build(units)) for units in chips]
    step = rms([dnl[middle - 1] for dnl, _ in tested])
    bend = rms([inl[middle] for _, inl in tested])
    worst = [sum(max(map(abs, e[k])) for e in tested) / CHIPS for k in (0, 1)]
    print(f"{name:9s}   {step:17.3f}   {bend:17.3f}   {worst[0]:11.3f}   {worst[1]:11.3f}")
print(f"formulas: {SPREAD * math.sqrt((1 << BITS) - 1):.3f} and {SPREAD:.3f} for the step, {SPREAD * math.sqrt(1 << BITS) / 2:.3f} for the bend")
