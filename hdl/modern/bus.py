"""Snooping caches on one bus: what MSI, MESI and MOESI send for the same work, and a check of every state three caches can reach."""
import sys

READ, WRITE = 'R', 'W'


class Bus:
    """Lines are 'M', 'O', 'E', 'S' or absent. Data is a version number: a read must return the newest."""

    def __init__(self, kind, cores, line=8, bug=''):
        self.kind, self.cores, self.line, self.bug = kind, cores, line, bug
        self.state = [{} for _ in range(cores)]
        self.data = [{} for _ in range(cores)]
        self.memory, self.newest = {}, {}
        self.asks = self.claims = self.from_memory = self.to_memory = self.between = 0

    def access(self, core, op, word):
        a = word // self.line
        mine, s = self.state[core], self.state[core].get(a)
        others = [i for i in range(self.cores) if i != core and a in self.state[i]]
        if op == READ and s is None or op == WRITE and s is None:
            self.asks += 1
            owner = next((i for i in others if self.state[i][a] in 'MOE'), None)
            if owner is not None and self.state[owner][a] in 'MO':
                self.between += 1
                self.data[core][a] = self.data[owner][a]
                if op == READ and self.kind != 'MOESI':              # the only fresh copy goes home before it is shared
                    self.memory[a] = self.data[owner][a]
                    self.to_memory += 1
            else:
                self.from_memory += 1
                self.data[core][a] = self.memory.get(a, 0)
            for i in others:
                if op == WRITE:
                    del self.state[i][a]
                elif self.state[i][a] in 'MO' and self.kind == 'MOESI':
                    self.state[i][a] = 'O'
                else:
                    self.state[i][a] = 'S'
            mine[a] = 'S' if others or self.kind == 'MSI' else 'E'
        elif op == WRITE and s in 'SO':
            self.claims += 1
            for i in others:
                if self.bug != 'deaf' or i != self.cores - 1:
                    del self.state[i][a]
        if op == WRITE:
            mine[a] = 'M'
            self.newest[a] = self.newest.get(a, 0) + 1
            self.data[core][a] = self.newest[a]
        return self.data[core][a] == self.newest.get(a, 0)

    def drop(self, core, a):
        if self.state[core].pop(a) in 'MO':
            self.memory[a] = self.data[core][a]
            self.to_memory += 1


def works(n=400):
    yield 'own data, read then write', [(c, op, 1000 * c + i) for c in range(4) for i in range(n) for op in (READ, WRITE)]
    yield 'one writes, three read', [x for i in range(n) for x in [(0, WRITE, i % 8)] + [(c, READ, i % 8) for c in (1, 2, 3)]]
    yield 'taking turns on a counter', [(i % 4, op, 0) for i in range(n) for op in (READ, WRITE)]
    yield 'own counters in one line', [(c, op, c) for i in range(n) for c in range(4) for op in (READ, WRITE)]
    yield 'own counters, own lines', [(c, op, 8 * c) for i in range(n) for c in range(4) for op in (READ, WRITE)]


def states(kind, cores=3, bug=''):
    """Every reachable combination of states of one line. Versions are kept as 'newest or not', so there are finitely many."""
    look = lambda b: (tuple(b.state[i].get(0, 'I') for i in range(cores)), tuple(b.data[i].get(0, 0) == b.newest.get(0, 0) for i in range(cores) if 0 in b.state[i]), b.memory.get(0, 0) == b.newest.get(0, 0))
    seen, todo = {look(Bus(kind, cores, bug=bug)): ()}, [()]
    while todo:
        path = todo.pop(0)
        for c in range(cores):
            for op in (READ, WRITE, 'drop'):
                b = Bus(kind, cores, bug=bug)
                for d, o in path + ((c, op),):
                    if o != 'drop':
                        fresh = b.access(d, o, 0)
                    elif 0 in b.state[d]:
                        b.drop(d, 0)
                s = look(b)
                if op != 'drop' and not fresh:
                    return f'after {" ".join(f"{o}{d}" for d, o in path + ((c, op),))} core {c} reads an old value'
                owners = [x for x in s[0] if x in 'ME']
                assert bug or not (owners and sum(x != 'I' for x in s[0]) > 1), s
                if s not in seen:
                    seen[s] = path + ((c, op),)
                    todo.append(seen[s])
    return f'{len({s[0] for s in seen})} combinations of three caches, every read is fresh'


if __name__ == '__main__':
    print(f'{"bus uses / lines from and to memory":38}' + ''.join(f'{k:>14}' for k in ('MSI', 'MESI', 'MOESI')))
    for name, work in works():
        cells = []
        for kind in ('MSI', 'MESI', 'MOESI'):
            b = Bus(kind, 4)
            assert all([b.access(*x) for x in work])
            cells.append(f'{b.asks + b.claims} / {b.from_memory + b.to_memory}')
        print(f'{name:38}' + ''.join(f'{c:>14}' for c in cells))
    for kind in ('MSI', 'MESI', 'MOESI'):
        print(f'{kind}: {states(kind)}')
    print(f'MESI, one cache misses a claim: {states("MESI", bug="deaf")}')
