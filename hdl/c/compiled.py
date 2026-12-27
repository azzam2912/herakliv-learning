"""Compiles kernels.c for RV32IM with clang, runs the machine code and counts clocks. `python3 compiled.py show` prints the assembly."""
import subprocess
import sys
import tempfile
from pathlib import Path
from riscv import NAMES, Machine, fields

HERE = Path(__file__).parent
FLAGS = ['--target=riscv32', '-march=rv32im', '-mabi=ilp32', '-ffreestanding', '-fno-unroll-loops', '-fno-asynchronous-unwind-tables']


def build(level, folder):
    """Machine code from address 0, and the address of every function."""
    elf, flat = f'{folder}/k{level}.elf', f'{folder}/k{level}.bin'
    subprocess.run(['clang', *FLAGS, f'-O{level}', '-nostdlib', '-fuse-ld=lld', '-Wl,-Ttext=0,--entry=0,--no-relax', '-o', elf, HERE / 'kernels.c'], check=True)
    subprocess.run(['llvm-objcopy-18', '-O', 'binary', '--only-section=.text', elf, flat], check=True)
    names = subprocess.run(['llvm-nm-18', elf], check=True, capture_output=True, text=True).stdout.split('\n')
    at = {line.split()[2]: int(line.split()[0], 16) for line in names if ' T ' in line}
    return Path(flat).read_bytes(), at


def text(m, at):
    while True:
        kind, name, rd, rs1, rs2, imm = fields(m.word(at))
        a, b, d = NAMES[rs1], NAMES[rs2], NAMES[rd]
        args = {'R': f'{d}, {a}, {b}', 'S': f'{b}, {imm}({a})', 'B': f'{a}, {b}, {at + imm:x}', 'U': f'{d}, {imm >> 12:#x}', 'J': f'{d}, {at + imm:x}'}.get(kind)
        yield f'{at:4x}:  {name:5} {args or (f"{d}, {imm}({a})" if name[0] == "l" or name == "jalr" else f"{d}, {a}, {imm}")}'
        if name == 'jalr':
            return
        at += 4


N, A, K, S = 1000, 0x4000, 0x3000, 0x2000
numbers = [(i * 7919) % 2003 - 1000 for i in range(N)]
CALLS = {'sum': (A, N), 'largest': (A, N), 'length': (S,), 'times10': (77,), 'tenth': (12345,), 'triangle': (N,), 'add_all': (A, K, N), 'add_all_restrict': (A, K, N)}
WANT = {'sum': sum(numbers), 'largest': max(numbers), 'length': N, 'times10': 770, 'tenth': 1234, 'triangle': N * (N + 1) // 2}


def run(flat, at, name):
    m = Machine(flat)
    for i, v in enumerate(numbers):
        m.ram[A + 4 * i:A + 4 * i + 4] = (v & 0xFFFFFFFF).to_bytes(4, 'little')
    m.ram[K] = 5
    m.ram[S:S + N] = b'x' * N
    got = m.run(at[name], *CALLS[name])
    if name in WANT:
        assert got == WANT[name] & 0xFFFFFFFF, (name, got)
    else:
        assert all(m.word(A + 4 * i) == (v + 5) & 0xFFFFFFFF for i, v in enumerate(numbers))
    return m


with tempfile.TemporaryDirectory() as folder:
    built = {level: build(level, folder) for level in (0, 1, 2)}
if sys.argv[1:] == ['show']:
    for level, name in ((0, 'sum'), (2, 'sum'), (2, 'times10'), (2, 'tenth'), (2, 'triangle')):
        flat, at = built[level]
        print(f'{name}, -O{level}')
        print('\n'.join(text(Machine(flat), at[name])))
else:
    print('clocks for 1000 items (or one call)   -O0     -O1     -O2')
    for name in CALLS:
        print(f'{name:34}' + ''.join(f'{run(flat, at, name).clocks:8}' for flat, at in built.values()))
    print('sum at -O2:', end='')
    m = run(*built[2], 'sum')
    print(f' {m.done} instructions, {m.loads} loads, {m.waits} waits for a load, {m.taken} taken branches')
