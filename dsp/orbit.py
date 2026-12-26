# One orbit, two ways to step it. Units: GM = 1, start at r = 1 with 0.8 of the circular speed.
import math


def run(method, steps, turns=20):
    x, y, vx, vy = 1.0, 0.0, 0.0, 0.8
    a = 1 / (2 - 0.8 ** 2)                       # half the long axis
    h = turns * 2 * math.pi * a ** 1.5 / steps
    for _ in range(steps):
        if method == "euler":
            r3 = (x * x + y * y) ** 1.5
            x, y, vx, vy = x + h * vx, y + h * vy, vx - h * x / r3, vy - h * y / r3
        else:                                    # leapfrog: half kick, drift, half kick
            r3 = (x * x + y * y) ** 1.5
            vx, vy = vx - h / 2 * x / r3, vy - h / 2 * y / r3
            x, y = x + h * vx, y + h * vy
            r3 = (x * x + y * y) ** 1.5
            vx, vy = vx - h / 2 * x / r3, vy - h / 2 * y / r3
    energy = (vx * vx + vy * vy) / 2 - 1 / math.hypot(x, y)
    return energy, x * vy - y * vx


print("start: energy %.4f, angular momentum %.4f" % (0.32 - 1, 0.8))
print("20 turns, steps per turn, energy, angular momentum")
for method in ("euler", "leapfrog"):
    for n in (200, 1000):
        e, l = run(method, 20 * n)
        print(f"{method:9s} {n:5d}  {e:8.4f}  {l:7.4f}")
