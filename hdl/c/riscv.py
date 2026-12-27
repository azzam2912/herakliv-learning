"""An RV32IM machine that reads real machine code, names its instructions, and counts the clocks of a five-stage pipeline."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent / 'arch'))
import rv

M32 = 0xFFFFFFFF
NAMES = 'zero ra sp gp tp t0 t1 t2 s0 s1 a0 a1 a2 a3 a4 a5 a6 a7 s2 s3 s4 s5 s6 s7 s8 s9 s10 s11 t3 t4 t5 t6'.split()
signed = rv.signed
SHORT = {'li': 'addi {0}, zero, {1}', 'mv': 'addi {0}, {1}, 0', 'ret': 'jalr zero, 0(ra)', 'call': 'jal ra, {0}', 'j': 'jal zero, {0}',
         'beqz': 'beq {0}, zero, {1}', 'bnez': 'bne {0}, zero, {1}', 'neg': 'sub {0}, zero, {1}'}


def assemble(text):
    """Register names and pseudo-instructions become plain RV32I for ../arch/rv.py."""
    out = []
    for line in text.splitlines():
        label, colon, code = line.split('#')[0].rpartition(':')
        op, *args = code.replace(',', ' ').split() or ['']
        if op in SHORT:
            code = SHORT[op].format(*args)
        op, *args = code.replace(',', ' ').replace('(', ' ( ').replace(')', ' ) ').split() or ['']
        args = [f'x{NAMES.index(a)}' if a in NAMES else a for a in args]
        out.append(f'{label}{colon} {op} {" ".join(args)}')
    return rv.assemble('\n'.join(out))


def fields(w):
    """(format, name, rd, rs1, rs2, immediate) of a 32-bit instruction."""
    op, rd, f3, rs1, rs2, f7 = w & 127, w >> 7 & 31, w >> 12 & 7, w >> 15 & 31, w >> 20 & 31, w >> 25
    i, s, u = signed(w) >> 20, signed(w) >> 25 << 5 | rd, w & 0xFFFFF000
    b = signed(w) >> 31 << 12 | (w >> 7 & 1) << 11 | (w >> 25 & 63) << 5 | (w >> 8 & 15) << 1
    j = signed(w) >> 31 << 20 | (w >> 12 & 255) << 12 | (w >> 20 & 1) << 11 | (w >> 21 & 1023) << 1
    alu = ['add', 'sll', 'slt', 'sltu', 'xor', 'srl', 'or', 'and'][f3]
    if op == 0x33:
        name = 'mul mulh mulhsu mulhu div divu rem remu'.split()[f3] if f7 == 1 else {'add': 'sub', 'srl': 'sra'}[alu] if f7 == 32 else alu
        return 'R', name, rd, rs1, rs2, 0
    if op == 0x13:
        name = 'srai' if alu == 'srl' and f7 == 32 else 'sltiu' if alu == 'sltu' else alu + 'i'
        return 'I', name, rd, rs1, 0, rs2 if f3 in (1, 5) else i
    if op == 0x03:
        return 'I', {0: 'lb', 1: 'lh', 2: 'lw', 4: 'lbu', 5: 'lhu'}[f3], rd, rs1, 0, i
    if op == 0x23:
        return 'S', ['sb', 'sh', 'sw'][f3], 0, rs1, rs2, s
    if op == 0x63:
        return 'B', {0: 'beq', 1: 'bne', 4: 'blt', 5: 'bge', 6: 'bltu', 7: 'bgeu'}[f3], 0, rs1, rs2, b
    if op in (0x37, 0x17):
        return 'U', 'lui' if op == 0x37 else 'auipc', rd, 0, 0, u
    if op == 0x6F:
        return 'J', 'jal', rd, 0, 0, j
    assert op == 0x67, f'unknown instruction {w:08x}'
    return 'I', 'jalr', rd, rs1, 0, i


class Machine:
    def __init__(self, code, size=1 << 16):
        self.ram = bytearray(size)
        self.ram[:len(code)] = code
        self.x = [0] * 32
        self.x[2] = size                                    # the stack starts at the top
        self.clocks = self.done = self.loads = self.stores = self.taken = self.waits = 0
        self.low = size
        self.pc = 0

    def word(self, at, n=4):
        return int.from_bytes(self.ram[at:at + n], 'little')

    def run(self, at, *args, watch=lambda m: None):
        """Calls the function at an address and returns a0."""
        END = 0xFFFFFFFC
        self.x[1], self.pc, loaded = END, at, 0
        for i, a in enumerate(args):
            self.x[10 + i] = a & M32
        while self.pc != END:
            watch(self)
            kind, name, rd, rs1, rs2, imm = fields(self.word(self.pc))
            wait = loaded and loaded in (rs1, rs2)          # needs a value that the load before it has just asked for
            loaded, after = 0, self.pc + 4
            a, b = self.x[rs1], self.x[rs2] if kind in 'RSB' else imm & M32
            value, jump = 0, None
            if kind == 'S':
                n, to = {'sb': 1, 'sh': 2, 'sw': 4}[name], a + imm & M32
                self.ram[to:to + n] = (b & (1 << 8 * n) - 1).to_bytes(n, 'little')
                self.stores += 1
            elif name in ('lb', 'lh', 'lw', 'lbu', 'lhu'):
                n = {'b': 1, 'h': 2, 'w': 4}[name[1]]
                value = self.word(a + imm & M32, n)
                if name in ('lb', 'lh'):
                    value -= (value >> 8 * n - 1) << 8 * n
                loaded = rd
                self.loads += 1
            elif kind == 'B':
                if {'beq': a == b, 'bne': a != b, 'blt': signed(a) < signed(b), 'bge': signed(a) >= signed(b), 'bltu': a < b, 'bgeu': a >= b}[name]:
                    jump = self.pc + imm
            elif kind == 'U':
                value = imm + (self.pc if name == 'auipc' else 0)
            elif name in ('jal', 'jalr'):
                value, jump = after, self.pc + imm if name == 'jal' else a + imm & ~1
            else:
                value = self.arithmetic(name if kind == 'R' else name.removesuffix('i').replace('sltiu', 'sltu'), a, b)
            if rd:
                self.x[rd] = value & M32
            self.done += 1
            self.waits += bool(wait)
            self.taken += jump is not None
            self.clocks += 1 + bool(wait) + 2 * (jump is not None)      # a taken branch or jump throws away two fetches
            self.low = min(self.low, self.x[2])
            self.pc = (after if jump is None else jump) & M32
        return self.x[10]

    @staticmethod
    def arithmetic(name, a, b):
        sa, sb, k = signed(a), signed(b), b & 31
        if name in ('div', 'rem'):
            q = -1 if b == 0 else abs(sa) // abs(sb) * (1 if (sa < 0) == (sb < 0) else -1)
            return q if name == 'div' else sa - q * sb if b else sa
        return {'add': a + b, 'sub': a - b, 'xor': a ^ b, 'or': a | b, 'and': a & b, 'sll': a << k, 'srl': a >> k, 'sra': sa >> k,
                'slt': int(sa < sb), 'sltu': int(a < b), 'mul': a * b, 'mulh': sa * sb >> 32, 'mulhu': a * b >> 32, 'mulhsu': sa * b >> 32,
                'divu': a // b if b else M32, 'remu': a % b if b else a}[name]


def code(words):
    return b''.join(w.to_bytes(4, 'little') for w in words)
