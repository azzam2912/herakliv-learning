"""How fast is a chip? 2000 chips, each with 200 critical paths of 20 gates of 50 ps.
Each chip is 5% slower or faster as a whole; each gate varies by another 10% on its own."""
import math, random

CHIPS, PATHS, GATES, MEAN, WHOLE, OWN = 2000, 200, 20, 50.0, 0.05, 0.10
rng = random.Random(1)
slowest, one = [], []
for _ in range(CHIPS):
    chip = 1 + rng.gauss(0, WHOLE)
    paths = [MEAN * (GATES * chip + math.sqrt(GATES) * rng.gauss(0, OWN)) for _ in range(PATHS)]   # sum of 20 independent gates
    slowest.append(max(paths)); one.append(paths[0])
slowest.sort(); one.sort()
at = lambda xs, q: xs[min(len(xs) - 1, int(q * len(xs)))]
print('nominal path                               %7.1f ps' % (GATES * MEAN))
print('one path, mean                             %7.1f ps' % (sum(one) / CHIPS))
print('slowest of 200 paths, mean                 %7.1f ps' % (sum(slowest) / CHIPS))
print('90%% of the chips are faster than           %7.1f ps' % at(slowest, 0.90))
print('99%% of the chips are faster than           %7.1f ps' % at(slowest, 0.99))
print('every gate 3 sigma slow at the same time   %7.1f ps' % (GATES * MEAN * (1 + 3 * math.hypot(WHOLE, OWN))))
print('3 sigma for the chip, 3 sigma for the path %7.1f ps' % (GATES * MEAN * (1 + 3 * WHOLE + 3 * OWN / math.sqrt(GATES))))
