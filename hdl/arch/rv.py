"""A small RV32I assembler and reference model: the "manual" that the hardware in this folder is checked against."""
import random

R = {'add': (0, 0), 'sub': (0, 32), 'sll': (1, 0), 'slt': (2, 0), 'sltu': (3, 0), 'xor': (4, 0), 'srl': (5, 0), 'sra': (5, 32), 'or': (6, 0), 'and': (7, 0)}
B = {'beq': 0, 'bne': 1, 'blt': 4, 'bge': 5, 'bltu': 6, 'bgeu': 7}
CSR = {'mtvec': 0x305, 'mscratch': 0x340, 'mepc': 0x341, 'mcause': 0x342, 'mtval': 0x343}
M32 = 0xFFFFFFFF
signed = lambda v: (v & M32) - ((v & 0x80000000) << 1)


def assemble(text):
    """One word per instruction. Labels end in a colon; numbers may be labels."""
    lines, labels = [], {}
    for line in text.splitlines():
        line = line.split('#')[0].strip()
        while ':' in line:
            name, line = line.split(':', 1)
            labels[name.strip()] = 4 * len(lines)
            line = line.strip()
        if line:
            lines.append(line)
    words = []
    for pc, line in enumerate(lines):
        op, *a = line.replace(',', ' ').replace('(', ' ').replace(')', ' ').split()
        reg = lambda s: int(s[1:])
        num = lambda s: labels[s] if s in labels else CSR[s] if s in CSR else int(s, 0)
        far = lambda s: num(s) - 4 * pc if s in labels else num(s)
        if op in R:
            f3, f7 = R[op]
            w = f7 << 25 | reg(a[2]) << 20 | reg(a[1]) << 15 | f3 << 12 | reg(a[0]) << 7 | 0x33
        elif op[:-1] in R or op == 'sltiu':
            f3, f7 = R['sltu' if op == 'sltiu' else op[:-1]]
            w = (num(a[2]) & 0xFFF | f7 << 5) << 20 | reg(a[1]) << 15 | f3 << 12 | reg(a[0]) << 7 | 0x13
        elif op == 'lw':
            w = (num(a[1]) & 0xFFF) << 20 | reg(a[2]) << 15 | 2 << 12 | reg(a[0]) << 7 | 3
        elif op == 'sw':
            i = num(a[1])
            w = (i >> 5 & 127) << 25 | reg(a[0]) << 20 | reg(a[2]) << 15 | 2 << 12 | (i & 31) << 7 | 0x23
        elif op in B:
            i = far(a[2])
            w = (i >> 12 & 1) << 31 | (i >> 5 & 63) << 25 | reg(a[1]) << 20 | reg(a[0]) << 15 | B[op] << 12 | (i >> 1 & 15) << 8 | (i >> 11 & 1) << 7 | 0x63
        elif op in ('lui', 'auipc'):
            w = (num(a[1]) & 0xFFFFF) << 12 | reg(a[0]) << 7 | (0x37 if op == 'lui' else 0x17)
        elif op == 'jal':
            i = far(a[1])
            w = (i >> 20 & 1) << 31 | (i >> 1 & 1023) << 21 | (i >> 11 & 1) << 20 | (i >> 12 & 255) << 12 | reg(a[0]) << 7 | 0x6F
        elif op == 'jalr':
            w = (num(a[1]) & 0xFFF) << 20 | reg(a[2]) << 15 | reg(a[0]) << 7 | 0x67
        elif op == 'csrrw':
            w = num(a[1]) << 20 | reg(a[2]) << 15 | 1 << 12 | reg(a[0]) << 7 | 0x73
        elif op == 'mul':                                  # not in RV32I: our hardware traps on it
            w = 1 << 25 | reg(a[2]) << 20 | reg(a[1]) << 15 | reg(a[0]) << 7 | 0x33
        else:
            w = {'ecall': 0x73, 'mret': 0x30200073, 'nop': 0x13}[op] if op != '.word' else num(a[0])
        words.append(w & M32)
    return words


class Trap(Exception):
    pass


class Machine:
    """Executes one instruction per step() and returns (pc, rd, value, store address, store data); rd = 0 when nothing is written."""

    def __init__(self, program, data=(), size=4096):
        self.rom, self.pc, self.x = program, 0, [0] * 32
        self.ram = list(data) + [0] * (size - len(data))
        self.csr = {n: 0 for n in CSR.values()}

    def step(self):
        pc = self.pc
        w = self.rom[pc >> 2] if pc >> 2 < len(self.rom) else 0x13
        try:
            rd, value, addr, data, self.pc = self.execute(w, pc)
        except Trap as t:
            self.csr[0x341], (self.csr[0x342], self.csr[0x343]) = pc, t.args
            self.pc = self.csr[0x305]
            return pc, 0, 0, None, 0
        if rd:
            self.x[rd] = value
        if addr is not None:
            self.ram[addr >> 2] = data
        return pc, rd, value if rd else 0, addr, data

    def execute(self, w, pc):
        op, rd, f3, a, b, f7 = w & 127, w >> 7 & 31, w >> 12 & 7, self.x[w >> 15 & 31], self.x[w >> 20 & 31], w >> 25
        imm, after = signed(w) >> 20, pc + 4
        if op == 0x33 and f7 in ((0, 32) if f3 in (0, 5) else (0,)) or op == 0x13 and (f3 not in (1, 5) or f7 in ((0, 32) if f3 == 5 else (0,))):
            alt, b = f7 == 32 and (op == 0x33 or f3 == 5), b if op == 0x33 else imm & M32
            value = [a - b if alt else a + b, a << (b & 31), signed(a) < signed(b), a < b, a ^ b, signed(a) >> (b & 31) if alt else a >> (b & 31), a | b, a & b][f3]
            return rd, int(value) & M32, None, 0, after
        if op == 3 and f3 == 2:
            at = a + imm & M32
            if at & 3 or at >> 2 >= len(self.ram):
                raise Trap(4 if at & 3 else 5, at)
            return rd, self.ram[at >> 2], None, 0, after
        if op == 0x23 and f3 == 2:
            at = a + (signed(w) >> 25 << 5 | rd) & M32
            if at & 3 or at >> 2 >= len(self.ram):
                raise Trap(6 if at & 3 else 7, at)
            return 0, 0, at, b, after
        if op == 0x63 and f3 not in (2, 3):
            taken = [a == b, 0, signed(a) < signed(b), a < b][f3 >> 1] ^ (f3 & 1)
            off = signed(w) >> 31 << 12 | (w >> 7 & 1) << 11 | (w >> 25 & 63) << 5 | (w >> 8 & 15) << 1
            return 0, 0, None, 0, self.target(pc + off) if taken else after
        if op == 0x37:
            return rd, w & 0xFFFFF000, None, 0, after
        if op == 0x17:
            return rd, pc + (w & 0xFFFFF000) & M32, None, 0, after
        if op == 0x6F:
            off = signed(w) >> 31 << 20 | (w >> 12 & 255) << 12 | (w >> 20 & 1) << 11 | (w >> 21 & 1023) << 1
            return rd, after, None, 0, self.target(pc + off)
        if op == 0x67 and f3 == 0:
            return rd, after, None, 0, self.target(a + imm & ~1)
        if w == 0x73:
            raise Trap(11, 0)
        if w == 0x30200073:
            return 0, 0, None, 0, self.csr[0x341]
        if op == 0x73 and f3 == 1 and w >> 20 in self.csr:
            old, self.csr[w >> 20] = self.csr[w >> 20], a
            return rd, old, None, 0, after
        raise Trap(2, w)

    def target(self, t):
        if t & 3:
            raise Trap(0, t & M32)
        return t & M32


def noise(seed, n=400):
    """A random program: arithmetic, loads and stores near address 0, short forward jumps, and now and then something that traps.
    The handler also looks at memory: only then does a store that ran too early show."""
    r = random.Random(seed)
    out = ['addi x31, x0, handler', 'csrrw x0, mtvec, x31'] + [f'addi x{i}, x0, {r.randrange(-2048, 2048)}' for i in range(1, 8)]
    reg = lambda: f'x{r.randrange(8)}'
    for i in range(n):
        k = r.random()
        if k < .3:
            s = f'{r.choice(list(R))} {reg()}, {reg()}, {reg()}'
        elif k < .5:
            o = r.choice(['addi', 'xori', 'slti', 'sltiu', 'slli', 'srli', 'srai', 'andi', 'ori'])
            s = f'{o} {reg()}, {reg()}, {r.randrange(32) if o in ("slli", "srli", "srai") else r.randrange(-2048, 2048)}'
        elif k < .65:
            s = f'lw {reg()}, {4 * r.randrange(16)}(x0)'
        elif k < .77:
            s = f'sw {reg()}, {4 * r.randrange(16)}(x0)'
        elif k < .9:
            s = f'{r.choice(list(B))} {reg()}, {reg()}, l{min(n, i + r.randrange(1, 5))}'
        elif k < .94:
            s = f'jal {reg()}, l{min(n, i + r.randrange(1, 5))}'
        elif k < .95:
            s = f'auipc {reg()}, {r.randrange(1 << 20)}'
        else:
            s = r.choice(['ecall', 'mul x1, x2, x3', f'lw {reg()}, 2(x0)', f'sw {reg()}, 1(x0)', f'lw {reg()}, 0({reg()})'])
        out.append(f'l{i}: {s}')
    return '\n'.join(out + [f'l{n}: jal x0, l{n}', 'handler: csrrw x30, mepc, x0', 'csrrw x29, mcause, x0', *(f'lw x28, {4 * i}(x0)' for i in range(16)), 'addi x30, x30, 4', 'csrrw x0, mepc, x30', 'mret'])
