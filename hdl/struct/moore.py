"""The smallest machine that behaves the same: split groups of states until nothing splits."""


def refine(out, step):
    """out[s] is the output of state s, step[s][x] the next state. Returns the group of each state and the number of rounds."""
    names = {}
    group = [names.setdefault(o, len(names)) for o in out]
    rounds = 0
    while True:
        names = {}
        new = [names.setdefault((group[s], *(group[t] for t in step[s])), len(names)) for s in range(len(out))]
        if len(names) == len(set(group)):
            return group, rounds
        group, rounds = new, rounds + 1


def multiples(m):
    """Reads a binary number, highest bit first, and says whether m divides it. The state is the remainder."""
    return [r == 0 for r in range(m)], [[(2 * r + x) % m for x in (0, 1)] for r in range(m)]


if __name__ == '__main__':
    print(' m = 2^k q  states  rounds  groups of remainders')
    for m in (5, 6, 7, 8, 10, 12, 16, 20, 24, 96, 100):
        q, k = m, 0
        while q % 2 == 0:
            q, k = q // 2, k + 1
        group, rounds = refine(*multiples(m))
        sets = {}
        for r, g in enumerate(group):
            sets.setdefault(g, []).append(r)
        shared = [s for s in sets.values() if len(s) > 1]
        text = ' '.join('{' + ','.join(map(str, s)) + '}' for s in shared) if m <= 12 else f'{len(shared)} of them merged'
        print(f'{m:3} = {2 ** k:2} * {q:<3}{len(sets):5}{rounds:8}  {text or "none merged"}')
