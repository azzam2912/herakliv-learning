"""A small SAT solver, asked whether two circuits can ever differ."""
from itertools import count


class Circuit:
    def __init__(self):
        self.new, self.clauses = count(1), []

    def gate(self, kind, a, b):
        """Adds a wire z = a kind b and the clauses that say so."""
        z = next(self.new)
        self.clauses += {'and': [(-z, a), (-z, b), (z, -a, -b)], 'or': [(z, -a), (z, -b), (-z, a, b)],
                         'xor': [(-z, a, b), (-z, -a, -b), (z, -a, b), (z, a, -b)]}[kind]
        return z


def simplify(clauses, lit):
    out = []
    for c in clauses:
        if lit in c:
            continue
        c = tuple(x for x in c if x != -lit)
        if not c:
            return None
        out.append(c)
    return out


def solve(clauses, tried=None):
    """Returns the true literals, or None. Forced values first, then a guess on the shortest clause."""
    tried = tried if tried is not None else [0]
    fixed = []
    while clauses:
        unit = next((c[0] for c in clauses if len(c) == 1), None)
        if unit is None:
            break
        fixed.append(unit)
        clauses = simplify(clauses, unit)
        if clauses is None:
            return None
    if not clauses:
        return fixed
    guess = min(clauses, key=len)[0]
    for lit in (guess, -guess):
        tried[0] += 1
        rest = simplify(clauses, lit)
        if rest is not None:
            found = solve(rest, tried)
            if found is not None:
                return fixed + [lit] + found
    return None


def adders(n, bug=False):
    """Ripple carry with majority gates against carries from generate and propagate."""
    c = Circuit()
    a, b = [next(c.new) for _ in range(n)], [next(c.new) for _ in range(n)]
    carry, other, differ = None, None, []
    for i in range(n):
        p, g = c.gate('xor', a[i], b[i]), c.gate('and', a[i], b[i])
        q = c.gate('or', a[i], b[i])
        if i == 0:
            carry, other = g, g
            continue
        differ.append(c.gate('xor', c.gate('xor', p, carry), c.gate('xor', p, other)))
        carry = c.gate('or', g, c.gate('and', q, carry))
        other = c.gate('or', g, c.gate('and', g if bug and i == n - 2 else p, other))
    differ.append(c.gate('xor', carry, other))
    c.clauses.append(tuple(differ))
    return c, a, b


def one_bit():
    """If the carry into a bit is the same in both circuits, so is the carry out. Three free wires, whatever the width."""
    c = Circuit()
    a, b, carry = (next(c.new) for _ in range(3))
    g = c.gate('and', a, b)
    first = c.gate('or', g, c.gate('and', c.gate('or', a, b), carry))
    second = c.gate('or', g, c.gate('and', c.gate('xor', a, b), carry))
    c.clauses.append((c.gate('xor', first, second),))
    return c


print('bits  wires  clauses  guesses  result')
for n, bug in (2, False), (3, False), (4, False), (5, False), (6, False), (6, True):
    c, a, b = adders(n, bug)
    tried = [0]
    model = solve(c.clauses, tried)
    word = lambda bits: sum(1 << i for i, x in enumerate(bits) if x in model)
    print(f'{n:4}{next(c.new) - 1:7}{len(c.clauses):9}{tried[0]:9}  ' + ('equal for all inputs' if model is None else f'differ, for example at a = {word(a)}, b = {word(b)}'))
tried = [0]
assert solve(one_bit().clauses, tried) is None
print(f'one bit at a time: {tried[0]} guesses per bit, so {63 * tried[0]} for 64 bits')
