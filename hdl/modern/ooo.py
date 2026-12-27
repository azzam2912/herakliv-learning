"""An out-of-order RV32I processor, clock by clock: rename, issue when ready, commit in order.
Every committed instruction is compared with the reference model in hdl/arch/rv.py."""
import random
import sys
from collections import deque
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / 'arch'))
from rv import Machine, Trap, assemble, noise, signed  # noqa: E402


class Entry:
    """One place in the reorder buffer."""

    def __init__(self, pc, w, guess):
        op = w & 127
        self.pc, self.w, self.guess = pc, w, guess
        self.load, self.store, self.alone = op == 3, op == 0x23, op == 0x73
        self.jump = op in (0x63, 0x67, 0x6F)
        self.rd = w >> 7 & 31 if op not in (0x23, 0x63) else 0
        reads = 0 if op in (0x37, 0x17, 0x6F) else 2 if op in (0x33, 0x23, 0x63) else 1
        self.reads = (w >> 15 & 31, w >> 20 & 31)[:reads]
        self.new = self.old = self.start = self.ready = self.at = self.trap = None
        self.value = self.word = self.next = 0


class Core:
    """width: instructions per clock in every stage. window: places in the reorder buffer.
    rename=False adds the waits a machine without renaming would need. loads: 'wait' for all older store addresses, or 'guess'."""

    def __init__(self, program, data=(), width=4, window=64, rename=True, loads='wait', perfect=False, front=3, slow=3, bug=''):
        self.rom, self.width, self.window, self.rename, self.loads, self.bug = program, width, window, rename, loads, bug
        self.front, self.slow = front, slow
        self.model, self.maths = Machine(program, data), Machine(program)
        self.ram = list(self.model.ram)
        self.map, self.free = list(range(32)), deque(range(32, 32 + window))
        self.value, self.known = [0] * (32 + window), [0] * (32 + window)      # known: clock from which the value can be used
        self.rob, self.pc, self.wake, self.clock = [], 0, 0, 0
        self.done = self.wrong = self.replays = 0
        self.table, self.target = {}, {}
        self.path = self.oracle(program, data) if perfect else None

    @staticmethod
    def oracle(program, data):
        m, path = Machine(program, data), []
        while True:
            path.append(m.step()[0])
            if m.pc == path[-1]:
                return path + [m.pc]

    def guess(self, pc, w):
        if self.path:
            i = self.done + len(self.rob) + 1
            return self.path[min(i, len(self.path) - 1)]
        op = w & 127
        if op == 0x63 and self.table.get(pc, 1) < 2:
            return pc + 4
        return self.target.get(pc, pc + 4) if op in (0x63, 0x6F, 0x67) else pc + 4

    def squash(self, keep, pc):
        """Undo everything younger than the first `keep` entries, youngest first."""
        for e in reversed(self.rob[keep:]):
            if e.rd:
                self.map[e.rd] = e.old
                self.free.appendleft(e.new)
        del self.rob[keep:]
        self.pc, self.wake = pc, self.clock + self.front

    # Stage 3: the oldest finished instructions become official.
    def commit(self):
        for _ in range(self.width):
            if not self.rob or self.rob[0].ready is None or self.rob[0].ready > self.clock:
                return
            e = self.rob[0]
            pc, rd, value, addr, word = self.model.step()
            mine = (e.pc, 0, 0, None, 0) if e.trap else (e.pc, e.rd, e.value if e.rd else 0, e.at if e.store else None, e.word)
            assert mine == (pc, rd, value, addr, word), f'instruction {self.done}, pc {pc:x}: got {mine}, want {(pc, rd, value, addr, word)}'
            self.done += 1
            if e.trap:
                self.squash(0, self.model.pc)
                return
            if e.store and self.bug != 'early':
                self.ram[e.at >> 2] = e.word
            if e.rd:
                self.free.append(e.old)
            self.rob.pop(0)
            if self.model.pc == pc:
                return 'end'

    # Stage 2: anything whose operands are ready may start.
    def issue(self):
        slots, i = self.width, 0
        while slots and i < len(self.rob):
            e = self.rob[i]
            if e.start is None and self.may_start(i, e):
                slots -= 1
                if self.execute(i, e):
                    return
            i += 1

    def may_start(self, i, e):
        if any(self.known[p] > self.clock for p in e.src):
            return False
        older = self.rob[:i]
        if e.alone and older:
            return False
        if not self.rename and e.rd and any(o.rd == e.rd and (o.ready is None or o.ready > self.clock) or e.rd in o.reads and o.start is None for o in older):
            return False
        return not (e.load and self.loads == 'wait' and any(o.store and o.start is None for o in older))

    def execute(self, i, e):
        """True if younger instructions were thrown away."""
        m, e.start = self.maths, self.clock
        for r, p in zip(e.reads, e.src):
            m.x[r] = self.value[p] if r else 0
        e.ready = self.clock + 1
        try:
            if e.load:
                e.at = m.x[e.reads[0]] + (signed(e.w) >> 20) & 0xFFFFFFFF
                if e.w >> 12 & 7 == 2 and not e.at & 3 and e.at >> 2 < len(self.ram):
                    near = [o for o in self.rob[:i] if o.store and o.at == e.at and not o.trap]
                    m.ram[e.at >> 2] = near[-1].word if near else self.ram[e.at >> 2]
                    e.ready = self.clock + self.slow
            if e.alone:
                m.csr = dict(self.model.csr)
            _, e.value, at, e.word, e.next = m.execute(e.w, e.pc)
            e.at = at if e.store else e.at
        except Trap as t:
            e.trap, e.next = t, e.guess
        if e.rd:
            self.value[e.new], self.known[e.new] = e.value, e.ready
        if self.bug == 'early' and e.store and not e.trap:
            self.ram[e.at >> 2] = e.word
        if e.store and not e.trap:                                       # did a younger load run too early?
            for j, o in enumerate(self.rob[i + 1:], i + 1):
                if o.load and o.start is not None and o.at == e.at:
                    self.replays += 1
                    self.squash(j, o.pc)
                    return True
        if e.jump and not e.trap:
            if e.w & 127 == 0x63:
                taken, c = e.next != e.pc + 4, self.table.get(e.pc, 1)
                self.table[e.pc] = min(3, c + 1) if taken else max(0, c - 1)
            if e.next != e.pc + 4:
                self.target[e.pc] = e.next
        if e.next != e.guess:
            self.wrong += 1
            self.squash(i + 1, e.next)
            return True

    # Stage 1: read, guess what follows, and give every result a register of its own.
    def dispatch(self):
        for _ in range(self.width):
            if self.clock < self.wake or len(self.rob) >= self.window or not self.free or self.rob and self.rob[-1].alone:
                return
            w = self.rom[self.pc >> 2] if self.pc >> 2 < len(self.rom) else 0x13
            e = Entry(self.pc, w, self.guess(self.pc, w))
            e.src = [self.map[r] for r in e.reads]
            if e.rd:
                e.old, e.new = self.map[e.rd], self.free.popleft()
                self.map[e.rd], self.known[e.new] = e.new, float('inf')
            self.rob.append(e)
            self.pc = e.guess

    def run(self, limit=10 ** 6):
        while self.clock < limit:
            if self.commit() == 'end':
                return self
            self.issue()
            self.dispatch()
            self.clock += 1
        raise RuntimeError('no end in sight')


def data_for(name):
    r = random.Random(1)
    if name == 'list':
        order, ram = [0] + r.sample(range(1, 64), 63), [0] * 128
        for here, after in zip(order, order[1:] + [0]):
            ram[2 * here:2 * here + 2] = [8 * after, here]
        return ram
    return [r.randrange(1 << 31) for _ in range(64)]


NAMES = ('sort', 'list', 'crc', 'fib')
source = lambda name: assemble((Path(__file__).parent.parent / 'arch' / f'{name}.s').read_text())
ipc = lambda name, **how: (lambda c: c.done / c.clock)(Core(source(name), data_for(name), **how).run())


def chain(name, slow=3):
    """Instructions divided by the longest chain of results that need each other: no machine with these latencies is faster."""
    m = Machine(source(name), data_for(name))
    regs, cells, count, longest = [0] * 32, {}, 0, 0
    while True:
        e = Entry(m.pc, m.rom[m.pc >> 2], 0)
        at = m.x[e.reads[0]] + (signed(e.w) >> 20) & 0xFFFFFFFF if e.load else None
        pc, rd, _, to, _ = m.step()
        t = max([regs[r] for r in e.reads] + [cells.get(at, 0) if e.load else 0]) + (slow if e.load else 1)
        if rd:
            regs[rd] = t
        if to is not None:
            cells[to] = t
        count, longest = count + 1, max(longest, t)
        if m.pc == pc:
            return count / longest


def table():
    print(f'{"instructions per clock":32}' + ''.join(f'{n:>8}' for n in NAMES))
    rows = [('one at a time, window 1', dict(width=1, window=1)), ('width 1, window 8', dict(width=1, window=8)),
            ('width 2, window 16', dict(width=2, window=16)), ('width 4, window 64', dict()), ('  without renaming', dict(rename=False)),
            ('  loads guess', dict(loads='guess')), ('  never a wrong guess', dict(perfect=True)), ('  both', dict(perfect=True, loads='guess')),
            ('width 16, window 256, both', dict(width=16, window=256, perfect=True, loads='guess'))]
    for title, how in rows:
        print(f'{title:32}' + ''.join(f'{ipc(n, **how):8.2f}' for n in NAMES))
    print(f'{"limit set by the data":32}' + ''.join(f'{chain(n):8.2f}' for n in NAMES))
    print('width 16, every guess right, by window')
    for size in (4, 16, 64, 256):
        print(f'{"  window " + str(size):32}' + ''.join(f'{ipc(n, width=16, window=size, perfect=True, loads="guess"):8.2f}' for n in NAMES))
    print('per 1000 instructions')
    for title, key, how in (('wrong jumps, width 4', 'wrong', {}), ('loads run again, width 16', 'replays', rows[-1][1])):
        cores = [Core(source(n), data_for(n), **how).run() for n in NAMES]
        print(f'{title:32}' + ''.join(f'{1000 * getattr(c, key) / c.done:8.1f}' for c in cores))


def noisy(count=60):
    total = 0
    for how in (dict(), dict(loads='guess'), dict(width=2, window=12, loads='guess'), dict(width=8, window=128, loads='guess', slow=7)):
        done = sum(Core(assemble(noise(seed)), **how).run().done for seed in range(count))
        total += done
        print(f'{str(how or "width 4, window 64"):66}{done:7} instructions, no difference')
    try:
        for seed in range(count):
            Core(assemble(noise(seed)), bug='early').run()
        print('stores that write when they execute: not noticed')
    except AssertionError as e:
        print(f'stores that write when they execute: program {seed}, {e}')


if __name__ == '__main__':
    {'table': table, 'noisy': noisy}[sys.argv[1]]()
