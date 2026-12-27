"""Rules that fire in the same clock: all of them read the old state. Which one-at-a-time order gives the same result?"""
from itertools import permutations, product

# A rule: its condition and its new values, both computed from the state. State: x, y, z in 0..3.
SETS = {
    'A: x = y      B: y = x': [lambda s: {'x': s['y']}, lambda s: {'y': s['x']}],
    'A: x = x + 1  B: y = x': [lambda s: {'x': s['x'] + 1}, lambda s: {'y': s['x']}],
    'A: x = x + 1  B: x = x - 1': [lambda s: {'x': s['x'] + 1}, lambda s: {'x': s['x'] - 1}],
    'A: x = y      B: x = z': [lambda s: {'x': s['y']}, lambda s: {'x': s['z']}],
    'A: x = x + 1  B: y = y + 1': [lambda s: {'x': s['x'] + 1}, lambda s: {'y': s['y'] + 1}],
    'A: x = y      B: y = z      C: z = x': [lambda s: {'x': s['y']}, lambda s: {'y': s['z']}, lambda s: {'z': s['x']}],
    'A: x = y      B: y = z      C: z = 0': [lambda s: {'x': s['y']}, lambda s: {'y': s['z']}, lambda s: {'z': 0}],
}


def orders(rules):
    """The orders that agree with firing together, from every start. If two rules write one register, the later one wins."""
    good = []
    for order in permutations(range(len(rules))):
        for start in product(range(4), repeat=3):
            old = dict(zip('xyz', start))
            together, turns = dict(old), dict(old)
            for i in order:
                together.update({k: v % 4 for k, v in rules[i](old).items()})
                turns.update({k: v % 4 for k, v in rules[i](turns).items()})
            if together != turns:
                break
        else:
            good.append(' '.join('ABC'[i] for i in order))
    return good


for name, rules in SETS.items():
    print(f'{name:42} {" or ".join(orders(rules)) or "no order: may not fire together"}')
