# A Kalman filter for position and speed, from noisy positions only, next to two simpler guesses.
import random
from math import sqrt

T, KICK, NOISE, STEPS = 0.1, 2.0, 1.0, 4000  # time step, acceleration noise, position noise (standard deviations)
random.seed(4)

# x = (position, speed); a random acceleration acts during each step
Q = [[KICK**2 * T**4 / 4, KICK**2 * T**3 / 2], [KICK**2 * T**3 / 2, KICK**2 * T**2]]
R = NOISE**2


def predict(x, P):
    x = [x[0] + T * x[1], x[1]]
    a, b, d = P[0][0], P[0][1], P[1][1]
    return x, [[a + 2 * T * b + T * T * d + Q[0][0], b + T * d + Q[0][1]], [b + T * d + Q[0][1], d + Q[1][1]]]


def update(x, P, y):
    room = P[0][0] + R
    K = [P[0][0] / room, P[1][0] / room]
    miss = y - x[0]
    x = [x[0] + K[0] * miss, x[1] + K[1] * miss]
    P = [[(1 - K[0]) * P[0][0], (1 - K[0]) * P[0][1]], [P[1][0] - K[1] * P[0][0], P[1][1] - K[1] * P[0][1]]]
    return x, P, K


truth = [0.0, 0.0]
guess, P = [0.0, 0.0], [[100.0, 0.0], [0.0, 100.0]]
last = None
errors = {"measurement": [], "Kalman": [], "speed, two points": [], "speed, Kalman": []}
print("step   K1      K2      expected position error")
for n in range(1, STEPS + 1):
    push = random.gauss(0, KICK)
    truth = [truth[0] + T * truth[1] + push * T * T / 2, truth[1] + push * T]
    y = truth[0] + random.gauss(0, NOISE)
    guess, P = predict(guess, P)
    guess, P, K = update(guess, P, y)
    if n in (1, 2, 5, 10, 50, 4000):
        print(f"{n:4d}   {K[0]:.4f}  {K[1]:.4f}  {sqrt(P[0][0]):.3f}")
    if n > 100:
        errors["measurement"].append(y - truth[0])
        errors["Kalman"].append(guess[0] - truth[0])
        errors["speed, two points"].append((y - last) / T - truth[1])
        errors["speed, Kalman"].append(guess[1] - truth[1])
    last = y
print("root mean square errors over the run:")
for name, e in errors.items():
    print(f"  {name:18s} {sqrt(sum(v * v for v in e) / len(e)):.3f}")
