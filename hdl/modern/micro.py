"""An RV32I processor whose control unit is a table: one shared bus, one line of the table per clock."""
import sys
from math import ceil, log2
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / 'arch'))
from rv import Machine, assemble, signed  # noqa: E402
from ooo import data_for, source  # noqa: E402

# Who drives the bus, who listens, what the ALU does with A and B, and which line is next.
# next: '' the line below, 'go' jump by opcode, 'fetch', 'wait' stay until memory is ready, 'if' fetch unless the branch is taken,
# 'zero' fetch if A is zero, or the name of a line.
CODE = {
    'fetch': [('PC', 'MA A', '', ''), ('MEM', 'IR', '', 'wait'), ('4', 'B', '', ''), ('ALU', 'PC', '+', 'go')],
    'op': [('RS1', 'A', '', ''), ('RS2', 'B', '', ''), ('ALU', 'RD', 'func', 'fetch')],
    'op-imm': [('RS1', 'A', '', ''), ('IMM', 'B', '', ''), ('ALU', 'RD', 'func', 'fetch')],
    'load': [('RS1', 'A', '', ''), ('IMM', 'B', '', ''), ('ALU', 'MA', '+', ''), ('MEM', 'RD', '', 'wait'), ('', '', '', 'fetch')],
    'store': [('RS1', 'A', '', ''), ('IMM', 'B', '', ''), ('ALU', 'MA', '+', ''), ('RS2', 'MEM', '', 'wait'), ('', '', '', 'fetch')],
    'branch': [('RS1', 'A', '', ''), ('RS2', 'B', '', 'if'), ('PC', 'A', '', ''), ('4', 'B', '', ''), ('ALU', 'A', '-', ''), ('IMM', 'B', '', ''), ('ALU', 'PC', '+', 'fetch')],
    'jal': [('PC', 'RD', '', ''), ('IMM', 'B', '', ''), ('ALU', 'PC', '+', 'fetch')],
    'jalr': [('RS1', 'A', '', ''), ('IMM', 'B', '', ''), ('PC', 'RD', '', ''), ('ALU', 'PC', '+', 'fetch')],
    'lui': [('IMM', 'RD', '', 'fetch')],
    # An instruction the hardware never heard of: copy x[rd] words from x[rs1] to x[rs2]. It costs table lines, not gates.
    'copy': [('RD', 'A', '', 'zero'), ('1', 'B', '', ''), ('ALU', 'RD', '-', ''), ('RS1', 'MA A', '', ''), ('MEM', 'T', '', 'wait'), ('4', 'B', '', ''), ('ALU', 'RS1', '+', ''),
             ('RS2', 'MA A', '', ''), ('T', 'MEM', '', 'wait'), ('ALU', 'RS2', '+', 'copy')],
}
OPCODE = {0x33: 'op', 0x13: 'op-imm', 3: 'load', 0x23: 'store', 0x63: 'branch', 0x6F: 'jal', 0x67: 'jalr', 0x37: 'lui', 0x0B: 'copy'}
ROM = [(name, i, *line) for name, lines in CODE.items() for i, line in enumerate(lines)]
START = {name: next(k for k, r in enumerate(ROM) if r[:2] == (name, 0)) for name in CODE}


def run(program, data=(), memory=1):
    """Clocks and instructions until a jump to itself. Compares registers and memory with the reference model after each instruction."""
    model, calc = Machine(program, data), Machine(program)
    s, x, ram = dict.fromkeys(('PC', 'MA', 'IR', 'A', 'B', 'T'), 0), [0] * 32, list(model.ram)
    at, clocks, done, waited = 0, 0, 0, 0
    while True:
        if ROM[at][:2] == ('fetch', 0) and clocks:
            if s['IR'] & 127 == 0x0B:                                      # the reference model does not know it either
                model.pc, model.x, model.ram = s['PC'], list(x), list(ram)
            else:
                model.step()
                assert (model.pc, model.x, model.ram) == (s['PC'], x, ram), f'difference after instruction {done}'
            done += 1
            if s['PC'] == last:
                return clocks, done, ram
        if ROM[at][:2] == ('fetch', 0):
            last = s['PC']
        _, _, bus, to, alu, after = ROM[at]
        clocks += 1
        w = s['IR']
        rd, r1, r2 = w >> 7 & 31, w >> 15 & 31, w >> 20 & 31
        name = OPCODE.get(w & 127)
        if after == 'wait' and waited < memory - 1:
            waited += 1
            continue
        waited = 0
        calc.x[1], calc.x[2] = s['A'], s['B']
        func = lambda: calc.execute(w & 0xFE007000 & (~0 if name == 'op' or w >> 12 & 7 == 5 else 0x7000) | 2 << 20 | 1 << 15 | 3 << 7 | 0x33, 0)[1]
        imm = {'load': signed(w) >> 20, 'op-imm': signed(w) >> 20, 'jalr': signed(w) >> 20, 'store': signed(w) >> 25 << 5 | rd, 'lui': w & 0xFFFFF000,
               'branch': signed(w) >> 31 << 12 | (w >> 7 & 1) << 11 | (w >> 25 & 63) << 5 | (w >> 8 & 15) << 1,
               'jal': signed(w) >> 31 << 20 | (w >> 12 & 255) << 12 | (w >> 20 & 1) << 11 | (w >> 21 & 1023) << 1}.get(name, 0)
        on_bus = {'PC': s['PC'], 'RS1': x[r1], 'RS2': x[r2], 'RD': x[rd], '4': 4, '1': 1, 'T': s['T'], 'IMM': imm}.get(bus, 0)
        if bus == 'MEM':
            on_bus = program[s['MA'] >> 2] if at < len(CODE['fetch']) else ram[s['MA'] >> 2]
        if bus == 'ALU':
            on_bus = {'+': lambda: s['A'] + s['B'], '-': lambda: s['A'] - s['B'], 'func': func}[alu]()
        on_bus &= 0xFFFFFFFF
        for t in to.split():
            if t == 'MEM':
                ram[s['MA'] >> 2] = on_bus
            elif t[0] == 'R':
                x[{'RD': rd, 'RS1': r1, 'RS2': r2}[t]] = on_bus
                x[0] = 0
            else:
                s[t] = on_bus
        if after == 'go':
            at = START[OPCODE[s['IR'] & 127]]
        elif after == 'if':
            a, b = s['A'], s['B']
            f = w >> 12 & 7
            taken = [a == b, 0, signed(a) < signed(b), a < b][f >> 1] ^ (f & 1)
            at = at + 1 if taken else 0
        elif after == 'zero':
            at = at + 1 if s['A'] else 0
        else:
            at = START[after] if after in START else at + 1


if __name__ == '__main__':
    fields = list(zip(*(r[2:] for r in ROM)))
    listeners = sorted({t for f in fields[1] for t in f.split()})
    wide = len(set(fields[0]) - {''}) + len(listeners) + len(set(fields[2]) - {''}) + len(set(fields[3]) - {''})
    packed = sum(ceil(log2(len(set(f)))) for f in fields)
    different = len({r[2:] for r in ROM})
    print(f'{len(ROM)} lines, {different} of them different')
    print(f'one wire per signal: {wide} bits a line, {wide * len(ROM)} in all')
    print(f'numbered choices:    {packed} bits a line, {packed * len(ROM)} in all')
    point = ceil(log2(different))
    print(f'two levels:          {point} bits a line and {different} wide lines, {point * len(ROM) + wide * different} in all')
    print('clocks per instruction, memory of 1 and 10 clocks')
    for name in ('sort', 'crc', 'fib'):
        print(f'  {name:8}' + ''.join(f'{(lambda r: r[0] / r[1])(run(source(name), data_for(name), m)):8.2f}' for m in (1, 10)))
    loop = assemble('addi x1, x0, 64\naddi x2, x0, 0\naddi x3, x0, 1024\nl: lw x4, 0(x2)\nsw x4, 0(x3)\naddi x2, x2, 4\naddi x3, x3, 4\naddi x1, x1, -1\nbne x1, x0, l\ne: jal x0, e')
    one = assemble(f'addi x1, x0, 64\naddi x2, x0, 0\naddi x3, x0, 1024\n.word {3 << 20 | 2 << 15 | 1 << 7 | 0x0B}\ne: jal x0, e')
    data = data_for('sort')
    print('copy 64 words: clocks with memory of 1 and 10 clocks')
    for title, p in (('a loop', loop), ('one instruction', one)):
        rows = [run(p, data, m) for m in (1, 10)]
        assert all(r[2][256:320] == data for r in rows)
        print(f'  {title:16}' + ''.join(f'{r[0]:8}' for r in rows))
