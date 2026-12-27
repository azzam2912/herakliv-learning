"""PI control of dy/dt = -y + sat(u), with and without anti-windup."""


def clip(v, limit):
    return max(-limit, min(limit, v))


def run(back, kp=4.0, ki=8.0, limit=1.2, dt=0.001, end=12.0):
    """Unit step. `back` feeds the clipped part of u back to the integrator."""
    y = integral = top = settled = 0.0
    for n in range(round(end / dt)):
        error = 1.0 - y
        wanted = kp * error + integral
        given = clip(wanted, limit)
        integral += dt * (ki * error + back * (given - wanted))
        y += dt * (given - y)
        top = max(top, y)
        if abs(y - 1.0) > 0.02:
            settled = (n + 1) * dt
    return 100 * (top - 1.0), settled


print("              overshoot %   settled s")
for name, back, limit in [
    ("no limit", 0.0, 1e9),
    ("limit 1.2", 0.0, 1.2),
    ("+ anti-windup", 4.0, 1.2),
]:
    over, settled = run(back, limit=limit)
    print(f"{name:14s}{over:8.1f}{settled:12.2f}")
