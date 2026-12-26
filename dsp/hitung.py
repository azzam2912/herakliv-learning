"""Counting comparisons instead of seconds: the same answer on every computer. No packages needed."""
from math import ceil, factorial, log2


class Counted:
    """A number that counts how often any two of its kind are compared."""
    count = 0

    def __init__(self, value):
        self.value = value

    def __lt__(self, other):
        Counted.count += 1
        return self.value < other.value


def insertion(xs):
    out = []
    for x in xs:
        i = len(out)
        while i > 0 and x < out[i - 1]:
            i -= 1
        out.insert(i, x)
    return out


def merge(xs):
    if len(xs) < 2:
        return xs
    a, b = merge(xs[:len(xs) // 2]), merge(xs[len(xs) // 2:])
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if b[j] < a[i]:
            out.append(b[j])
            j += 1
        else:
            out.append(a[i])
            i += 1
    return out + a[i:] + b[j:]


def shuffled(n):
    """The numbers 0 to n-1 in a messy but always equal order."""
    seed, xs = 1, list(range(n))
    for i in range(n - 1, 0, -1):
        seed = seed * 16807 % 2147483647
        j = seed % (i + 1)
        xs[i], xs[j] = xs[j], xs[i]
    return xs


print("     n   insertion      merge   at least")
for n in (100, 200, 400, 800, 1600):
    row = []
    for sort in (insertion, merge):
        Counted.count = 0
        result = sort([Counted(x) for x in shuffled(n)])
        assert [x.value for x in result] == list(range(n))
        row.append(Counted.count)
    print(f"{n:6d} {row[0]:11d} {row[1]:10d} {ceil(log2(factorial(n))):10d}")
