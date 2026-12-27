# From raw photons to a key: sifting, error estimate, error correction, privacy amplification.
import random
from math import log2

random.seed(84)
h = lambda q: 0 if q in (0, 1) else -q * log2(q) - (1 - q) * log2(1 - q)
bit = lambda: random.randrange(2)

def run(photons, eve, noise=0.01):
    """Send photons one at a time; Eve measures a fraction `eve` of them in a random basis."""
    log = []
    for _ in range(photons):
        a, basis = bit(), bit()
        value, axis = a, basis                      # what the photon carries
        if random.random() < eve:
            look = bit()
            if look != axis:
                value = bit()
            axis = look
        b_basis = bit()
        b = value if b_basis == axis else bit()
        if random.random() < noise:
            b ^= 1
        if basis == b_basis:                        # sifting: keep matching bases only
            log.append((basis, a, b))
    return log

def correct(alice, bob, q, passes=4):
    """Cascade, simplified: compare block parities, halve the block until the error is found."""
    n, told, bob = len(alice), 0, bob[:]
    orders = []
    parity = lambda bits, block: sum(bits[i] for i in block) % 2
    def fix(block):
        nonlocal told
        while len(block) > 1:
            half = block[:len(block) // 2]
            told += 1
            block = half if parity(alice, half) != parity(bob, half) else block[len(half):]
        bob[block[0]] ^= 1
        return block[0]
    size = max(4, round(0.73 / q))
    for p in range(passes):
        order = list(range(n))
        if p:
            random.shuffle(order)
        blocks = [order[i:i + size] for i in range(0, n, size)]
        orders.append(blocks)
        told += len(blocks)
        todo = [b for b in blocks if parity(alice, b) != parity(bob, b)]
        while todo:
            block = todo.pop()
            if parity(alice, block) == parity(bob, block):
                continue
            i = fix(block)                          # a repair here can expose an error in an earlier pass
            todo += [b for old in orders for b in old if i in b and parity(alice, b) != parity(bob, b)]
        size *= 2
    return bob, told

def squeeze(bits, length):
    """Privacy amplification: every key bit is the parity of a random half of the string (a Toeplitz matrix)."""
    n, row = len(bits), random.getrandbits(len(bits) + length)
    word = int(''.join(map(str, bits)), 2)
    return ''.join(str(bin((row >> k) & ((1 << n) - 1) & word).count('1') % 2) for k in range(length))

for eve in (0, 0.1, 0.5):
    log = run(20000, eve)
    test, keep = log[::4], log[1::4] + log[2::4] + log[3::4]
    rate = [sum(a != b for s, a, b in test if s == basis) / sum(s == basis for s, a, b in test) for basis in (0, 1)]
    q = max(rate)
    print(f'Eve looks at {eve:.0%}: {len(log)} sifted, QBER {rate[0]:.3f} (Z) {rate[1]:.3f} (X)')
    if q > 0.10:
        print('  too many errors: throw it all away')
        continue
    alice, bob = [a for _, a, _ in keep], [b for _, _, b in keep]
    wrong = sum(a != b for a, b in zip(alice, bob))
    fixed, told = correct(alice, bob, max(q, 0.005))
    left = sum(a != b for a, b in zip(alice, fixed))
    n = len(keep)
    length = max(0, int(n * (1 - h(q + 0.01))) - told - 40)
    print(f'  {n} bits, {wrong} wrong; {told} parities told ({told / (n * h(wrong / n)):.2f} of Shannon), {left} wrong left')
    seed = random.getstate(); ka = squeeze(alice, length)
    random.setstate(seed); kb = squeeze(fixed, length)
    print(f'  key of {length} bits, equal: {ka == kb}, starts {ka[:24]}')
