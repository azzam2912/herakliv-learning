"""Instructions as numbers: every format, a constant that needs two instructions, and how far a branch can reach."""
from riscv import NAMES, assemble, fields

LINES = ['add a0, a1, a2', 'addi a0, a0, -1', 'lw a5, 8(sp)', 'sw a5, 8(sp)', 'beq a0, a1, -8', 'lui a0, 0x12345', 'jal ra, 2048']
print('instruction          hex       format  binary')
for line in LINES:
    w = assemble(line)[0]
    kind = fields(w)[0]
    cuts = {'R': (25, 20, 15, 12, 7, 0), 'I': (20, 15, 12, 7, 0), 'S': (25, 20, 15, 12, 7, 0), 'B': (25, 20, 15, 12, 7, 0)}.get(kind, (12, 7, 0))
    bits, top = [], 32
    for low in cuts:
        bits.append(f'{w >> low & (1 << top - low) - 1:0{top - low}b}')
        top = low
    print(f'{line:20} {w:08x}  {kind}       {" ".join(bits)}')


def constant(v):
    """lui sets the upper 20 bits; addi then adds a signed 12-bit number, so a low part above 2047 borrows one from above."""
    low = (v & 0xFFF) - ((v & 0x800) << 1)
    return (v - low >> 12) & 0xFFFFF, low


for v in (0x12345678, 0x12345FFF, 0xDEADBEEF):
    high, low = constant(v)
    assert ((high << 12) + low) & 0xFFFFFFFF == v
    print(f'li a0, {v:#x}: lui a0, {high:#x}; addi a0, a0, {low}')
kind, name, rd, rs1, rs2, imm = fields(0xFE0918E3)
print(f'fe0918e3 is {name} {NAMES[rs1]}, {NAMES[rs2]}, {imm}')
