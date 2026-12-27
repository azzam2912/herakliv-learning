"""How often each kind of number is fetched from the large buffer when an R x C array computes A (n x k) times B (k x m)."""
from math import ceil

ENERGY = {'multiply and add': 1, 'cell register': 1, 'neighbour': 2, 'buffer': 6, 'DRAM': 200}      # relative to one multiply-add; from Eyeriss (Chen, Emer, Sze 2016)


def count(kind, n, k, m, R, C):
    """(reads of A, reads of B, reads and writes of results, clocks), counted tile by tile."""
    a = b = c = t = 0
    if kind == 'results stay':                              # tiles of results; A and B stream through
        for i in range(0, n, R):
            for j in range(0, m, C):
                rows, cols = min(R, n - i), min(C, m - j)
                a, b, c, t = a + rows * k, b + cols * k, c + rows * cols, t + k + R + C - 2
    elif kind == 'weights stay':                            # tiles of B; rows of A stream through, results pass down
        for p in range(0, k, R):
            for j in range(0, m, C):
                rows, cols = min(R, k - p), min(C, m - j)
                a, b, t = a + rows * n, b + rows * cols, t + n + R + C - 2 + R      # R more clocks to load the weights
                c += cols * n * (1 if p == 0 else 2)       # later tiles read the partial sums back
    elif kind == 'one cell':                                # no array: nothing is reused
        a = b = n * k * m
        c, t = 2 * n * k * m - n * m, n * k * m
    return a, b, c, t


if __name__ == '__main__':
    n, k, m, R, C = 128, 256, 64, 16, 16
    print(f'A {n} x {k}, B {k} x {m}, {n * k * m} products, array {R} x {C}')
    print(f'{"":16}{"A":>10}{"B":>10}{"results":>10}{"clocks":>10}{"cells busy":>12}{"buffer energy per product":>28}')
    for kind in ('one cell', 'results stay', 'weights stay'):
        a, b, c, t = count(kind, n, k, m, R, C)
        cells = 1 if kind == 'one cell' else R * C
        print(f'{kind:16}{a:10}{b:10}{c:10}{t:10}{n * k * m / t / cells:12.0%}{ENERGY["buffer"] * (a + b + c) / (n * k * m):28.2f}')
