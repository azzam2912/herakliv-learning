"""Address translation as in RISC-V Sv32: 4 KiB pages, two levels of tables, and a small TLB in front."""
from collections import OrderedDict

V, R, W, U = 1, 2, 4, 16


class Fault(Exception):
    pass


class Memory:
    def __init__(self):
        self.word, self.reads, self.free = {}, 0, 0x100000

    def page(self):
        self.free += 4096
        return self.free - 4096

    def read(self, at):
        self.reads += 1
        return self.word.get(at, 0)


class Space:
    """One address space: map() is what the operating system does, walk() what the hardware does."""

    def __init__(self, memory):
        self.m, self.root = memory, memory.page()

    def map(self, virtual, physical, flags, big=False):
        top = self.root + 4 * (virtual >> 22)
        if big:                                                  # one entry for 4 MiB
            self.m.word[top] = physical >> 12 << 10 | flags | V
            return
        if not self.m.word.get(top, 0) & V:
            self.m.word[top] = self.m.page() >> 12 << 10 | V
        table = self.m.word[top] >> 10 << 12
        self.m.word[table + 4 * (virtual >> 12 & 1023)] = physical >> 12 << 10 | flags | V

    def walk(self, virtual, need):
        table = self.root
        for level in (1, 0):
            entry = self.m.read(table + 4 * (virtual >> 12 + 10 * level & 1023))
            if not entry & V:
                raise Fault(f'{virtual:08x}: not mapped')
            if entry & (R | W):                                  # a leaf
                if entry & need != need:
                    raise Fault(f'{virtual:08x}: not allowed')
                size = 12 + 10 * level
                return size, entry >> 10 << 12
            table = entry >> 10 << 12
        raise Fault(f'{virtual:08x}: not mapped')


class TLB:
    def __init__(self, space, places=16):
        self.space, self.places, self.held, self.misses = space, places, OrderedDict(), 0

    def translate(self, virtual, need=R):
        for size in (12, 22):
            key = size, virtual >> size
            if key in self.held:
                self.held.move_to_end(key)
                return self.held[key] | virtual & (1 << size) - 1
        self.misses += 1
        size, physical = self.space.walk(virtual, need)
        self.held[size, virtual >> size] = physical
        if len(self.held) > self.places:
            self.held.popitem(last=False)
        return physical | virtual & (1 << size) - 1


def matrix(by_row, big, n=512):
    """Reads an n x n matrix of words at virtual address 0x400000 (1 MiB for n = 512)."""
    m = Memory()
    s = Space(m)
    for i in range(1 if big else n * n * 4 >> 12):
        s.map(0x400000 + (i << 12), 0x800000 + (i << 12), R | W, big)
    t = TLB(s)
    m.reads = 0
    for i in range(n):
        for j in range(n):
            t.translate(0x400000 + 4 * (n * i + j if by_row else n * j + i))
    return t.misses, m.reads / (n * n)


if __name__ == '__main__':
    print(f'{"512 x 512 words, TLB of 16":30}{"misses":>10}{"extra reads per access":>25}')
    for by_row, big in ((True, False), (False, False), (False, True)):
        misses, extra = matrix(by_row, big)
        print(f'{("along the rows" if by_row else "down the columns") + (", 4 MiB page" if big else ""):30}{misses:10}{extra:25.4f}')
    s = Space(Memory())
    s.map(0x1000, 0x800000, R)
    for what, at, need in (('read', 0x1004, R), ('write', 0x1004, W), ('read', 0x5000, R)):
        try:
            size, physical = s.walk(at, need)
            print(f'{what} {at:08x}: {physical | at & 4095:08x}')
        except Fault as f:
            print(f'{what} {f}')
