"""How many two-input gates does each function of three inputs need? Every chain of gates is tried, shortest first."""
from collections import Counter
from itertools import combinations

INPUTS = (0b00001111, 0b00110011, 0b01010101)           # truth tables of a, b, c over the 8 rows
ALL = 0b11111111
# Functions that give 0 for inputs 00. The others are inverses, and an inverted signal can be absorbed by the next gate.
GATES = {'a&b': lambda x, y: x & y, 'a&~b': lambda x, y: x & ~y & ALL, '~a&b': lambda x, y: ~x & y & ALL, 'a^b': lambda x, y: x ^ y, 'a|b': lambda x, y: x | y}


def search(inputs, limit):
    cost = {0: 0, **{x: 0 for x in inputs}}

    def grow(chain, left, used):
        for x, y in combinations(chain, 2):
            for g in GATES.values():
                z = g(x, y)
                if z == 0 or z in chain:
                    continue
                if cost.get(z, 99) > used + 1:
                    cost[z] = used + 1
                if left > 1:
                    grow(chain + (z,), left - 1, used + 1)
    for n in range(1, limit + 1):
        grow(tuple(inputs), n, 0)
    return cost


cost = search(INPUTS, 4)
print('gates  functions')
for n, count in sorted(Counter(cost.values()).items()):
    print(f'{n:5}  {2 * count:9}')                      # each function and its inverse
print('total ', f'{2 * len(cost):9}')
a, b, c = INPUTS
for name, f in {'a ^ b ^ c': a ^ b ^ c, 'majority': a & b | c & (a | b), 'c ? a : b': c & a | ~c & b & ALL, 'exactly one': (a ^ b ^ c) & ~(a & b & c) & ALL}.items():
    print(f'{name:12} {cost[f]}')
