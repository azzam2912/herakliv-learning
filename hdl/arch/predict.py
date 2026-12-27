"""Branch predictors on the branches of real runs. Each one sees only what a fetch stage could know."""
from pathlib import Path
from random import Random
from rv import Machine, assemble

HERE = Path(__file__).parent


def branches(name, data):
    """[(pc, taken, backwards)] of every conditional branch in one run."""
    m, out = Machine(assemble((HERE / f'{name}.s').read_text()), data), []
    while True:
        w, before = m.rom[m.pc >> 2], m.pc
        m.step()
        if w & 127 == 0x63:
            out.append((before, m.pc != before + 4, w >> 31))
        if m.pc == before:
            return out


class Counters:
    """A table of n-bit counters, indexed by what `where` returns."""
    def __init__(self, bits, where):
        self.top, self.where, self.table = 2 ** bits - 1, where, {}
        self.all, self.own = 0, {}

    def guess(self, pc, back):
        self.at = self.where(self, pc)
        return self.table.get(self.at, (self.top + 1) // 2) > self.top // 2

    def learn(self, pc, taken):
        c = self.table.get(self.at, (self.top + 1) // 2)
        self.table[self.at] = min(self.top, c + 1) if taken else max(0, c - 1)
        self.all = (self.all << 1 | taken) & 0xFF
        self.own[pc] = (self.own.get(pc, 0) << 1 | taken) & 0xFF


class Backward:
    """No table: backward branches are loops, so guess taken."""
    def guess(self, pc, back):
        return bool(back)

    def learn(self, pc, taken):
        pass


KINDS = {
    'backward taken': Backward,
    '1 bit': lambda: Counters(1, lambda s, pc: pc),
    '2 bits': lambda: Counters(2, lambda s, pc: pc),
    'global history': lambda: Counters(2, lambda s, pc: (s.all ^ pc >> 2) & 0xFF),
    'own history': lambda: Counters(2, lambda s, pc: (pc, s.own.get(pc, 0))),
}


def accuracy(kind, trace):
    p, right = KINDS[kind](), 0
    for pc, taken, back in trace:
        right += p.guess(pc, back) == taken
        p.learn(pc, taken)
    return 100 * right / len(trace)


if __name__ == '__main__':
    r = Random(1)
    words = [r.randrange(1 << 31) for _ in range(64)]
    traces = {name: branches(name, words) for name in ('sort', 'crc', 'fib')}
    traces['loop of 4'] = [(0, i % 4 != 3, 1) for i in range(4000)]
    print(f'{"right guesses in %":18}' + ''.join(f'{n:>11}' for n in traces))
    for kind in KINDS:
        print(f'{kind:18}' + ''.join(f'{accuracy(kind, t):11.1f}' for t in traces.values()))
