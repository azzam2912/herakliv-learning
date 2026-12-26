"""Euler, midpoint and Runge-Kutta on problems whose answer is known. No packages needed."""
from math import exp, pi


def euler(f, t, y, h):
    return [a + h * b for a, b in zip(y, f(t, y))]


def midpoint(f, t, y, h):
    half = euler(f, t, y, h / 2)
    return [a + h * b for a, b in zip(y, f(t + h / 2, half))]


def rk4(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h / 2, [a + h / 2 * k for a, k in zip(y, k1)])
    k3 = f(t + h / 2, [a + h / 2 * k for a, k in zip(y, k2)])
    k4 = f(t + h, [a + h * k for a, k in zip(y, k3)])
    return [a + h / 6 * (p + 2 * q + 2 * r + s) for a, p, q, r, s in zip(y, k1, k2, k3, k4)]


def solve(method, f, y, end, n):
    h = end / n
    for i in range(n):
        y = method(f, i * h, y, h)
    return y


rc = lambda t, y: [-y[0]]                          # a capacitor, time in units of RC
print("error of a discharging capacitor after one RC")
print("steps      Euler   midpoint        RK4")
for n in (10, 20, 40, 80):
    errors = [abs(solve(m, rc, [1.0], 1, n)[0] - exp(-1)) for m in (euler, midpoint, rk4)]
    print(f"{n:5d}   " + "   ".join(f"{e:.2e}" for e in errors))

print()
print("Euler with steps that are too large: h = 1.9 RC and 2.1 RC")
for h in (1.9, 2.1):
    y, row = 1.0, []
    for _ in range(8):
        y += h * -y
        row.append(f"{y:6.2f}")
    print(f"{h} " + " ".join(row))


def swing(kind, n, periods):
    """A mass on a spring with omega = 1, n steps per period: its energy over the energy at the start."""
    h, x, v = 2 * pi / n, 1.0, 0.0
    for _ in range(n * periods):
        if kind == "Euler":
            x, v = x + h * v, v - h * x
        elif kind == "Euler-Cromer":
            v -= h * x
            x += h * v
        else:
            x, v = rk4(lambda t, y: [y[1], -y[0]], 0, [x, v], h)
    return x * x + v * v


print()
print("energy of a spring after 10 and 100 periods, 100 steps per period")
for kind in ("Euler", "Euler-Cromer", "RK4"):
    print(f"{kind:12s} {swing(kind, 100, 10):12.6g} {swing(kind, 100, 100):12.6g}")
