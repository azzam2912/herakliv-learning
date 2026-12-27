# Prefix adders and carry-save multiplication, built from their cells and tested with random numbers.
import random

random.seed(7)


def kogge_stone(n):
    """Levels of cells (i, j): the group ending at bit i absorbs the group ending at bit j."""
    levels, step = [], 1
    while step < n:
        levels.append([(i, i - step) for i in range(step, n)])
        step *= 2
    return levels


def brent_kung(n):
    up, step = [], 1
    while step < n:
        up.append([(i, i - step) for i in range(2 * step - 1, n, 2 * step)])
        step *= 2
    down = []
    while step > 1:
        step //= 2
        row = [(i, i - step) for i in range(3 * step - 1, n, 2 * step)]
        if row:
            down.append(row)
    return up + down


def add(a, b, n, levels):
    g = [(a >> i) & (b >> i) & 1 for i in range(n)]
    p = [((a >> i) ^ (b >> i)) & 1 for i in range(n)]
    s = p[:]
    for row in levels:
        old_g, old_p = g[:], p[:]
        for i, j in row:
            g[i] = old_g[i] | (old_p[i] & old_g[j])
            p[i] = old_p[i] & old_p[j]
    carry = [0] + g
    return sum((s[i] ^ carry[i]) << i for i in range(n)) + (carry[n] << n)


def fan_out(levels):
    most = 0
    for row in levels:
        used = {}
        for _, j in row:
            used[j] = used.get(j, 0) + 1
        most = max(most, max(used.values()))
    return most + 1  # the group also goes on to its own bit


print("adder         bits  levels  cells  fan-out  1000 sums right")
for n in (16, 64):
    for name, build in (("Kogge-Stone", kogge_stone), ("Brent-Kung", brent_kung)):
        rows = build(n)
        pairs = [(random.getrandbits(n), random.getrandbits(n)) for _ in range(1000)]
        right = all(add(a, b, n, rows) == a + b for a, b in pairs)
        print(f"{name:12} {n:5} {len(rows):7} {sum(map(len, rows)):6} {fan_out(rows):8}  {right}")


def booth(y, n):
    """Digits -2..2 of a signed n-bit number, lowest first."""
    bit = lambda i: 0 if i < 0 else (y >> min(i, n - 1)) & 1
    return [bit(2 * i - 1) + bit(2 * i) - 2 * bit(2 * i + 1) for i in range((n + 1) // 2)]


def reduce(rows, mask):
    """Rows of three become two until two are left; the number of levels is returned too."""
    levels = 0
    while len(rows) > 2:
        out = []
        while len(rows) >= 3:
            a, b, c = rows[:3]
            rows = rows[3:]
            out += [a ^ b ^ c, ((a & b | b & c | a & c) << 1) & mask]
        rows = out + rows
        levels += 1
    return sum(rows) & mask, levels


print()
print("multiplier    bits  rows  carry-save levels  1000 products right")
for n in (16, 32, 64):
    mask = (1 << 2 * n) - 1
    for name in ("plain", "Booth"):
        right = True
        for _ in range(1000):
            x = random.getrandbits(n - 1)
            y = random.getrandbits(n - 1)
            if name == "plain":
                rows = [(x << i) if (y >> i) & 1 else 0 for i in range(n)]
            else:
                rows = [(d * x << 2 * i) & mask for i, d in enumerate(booth(y, n))]
            product, levels = reduce(rows[:], mask)
            right &= product == x * y
        print(f"{name:12} {n:5} {len(rows):5} {levels:18}  {right}")
