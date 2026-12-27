"""One physical page under two virtual addresses, seen through three first-level caches."""
PAGE, LINE = 4096, 64


class Cache:
    """index and tag: which address picks the set, and which one is compared."""

    def __init__(self, size, ways, index, tag):
        self.sets, self.ways, self.index, self.tag = size // LINE // ways, ways, index, tag
        self.lines, self.memory = {}, {}

    def find(self, virtual, physical):
        pick = lambda which: (virtual if which == 'virtual' else physical) // LINE
        s, t = pick(self.index) % self.sets, pick(self.tag)
        held = self.lines.setdefault(s, [])
        for line in held:
            if line[0] == t:
                held.remove(line)
                held.append(line)
                return line
        if len(held) == self.ways:
            _, where, data, dirty = held.pop(0)
            if dirty:
                self.memory[where] = data
        held.append([t, physical // LINE, self.memory.get(physical // LINE, 0), False])
        return held[-1]

    def read(self, v, p):
        return self.find(v, p)[2]

    def write(self, v, p, value):
        self.find(v, p)[2:] = value, True


def wrong(size, ways, index, tag, step):
    """Two names for one page, `step` pages apart. Write through one name, read through the other."""
    c, bad = Cache(size, ways, index, tag), 0
    for i in range(PAGE // LINE):
        p, one, two = 0x80000 + i * LINE, 0x10000 + i * LINE, 0x10000 + step * PAGE + i * LINE
        c.read(two, p)
        c.write(one, p, i + 1)
        bad += c.read(two, p) != i + 1
    return bad


if __name__ == '__main__':
    print(f'{"stale lines out of 64, second name":38}{"1 page on":>12}{"4 pages on":>12}')
    for title, *how in (('32 KiB, 2 ways, virtual tags', 32768, 2, 'virtual', 'virtual'), ('32 KiB, 2 ways, physical tags', 32768, 2, 'virtual', 'physical'),
                        ('32 KiB, 8 ways, physical tags', 32768, 8, 'virtual', 'physical'), ('32 KiB, 2 ways, all physical', 32768, 2, 'physical', 'physical')):
        print(f'{title:38}' + ''.join(f'{wrong(*how, step):12}' for step in (1, 4)))
