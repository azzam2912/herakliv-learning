"""Runs hanoi.s, checks that it keeps its promises to the caller, and draws the stack at its deepest."""
import random
import sys
from pathlib import Path
from riscv import NAMES, Machine, assemble, code

text = (Path(__file__).parent / 'hanoi.s').read_text()
SAVED = [2, 8, 9, *range(18, 28)]                            # sp and s0 to s11


def call(source, n):
    m, r = Machine(code(assemble(source))), random.Random(n)
    for i in SAVED[1:]:
        m.x[i] = r.randrange(1 << 32)
    before = [m.x[i] for i in SAVED]
    moves = m.run(0, n, 1, 3, 2)
    return m, moves, [NAMES[i] for i, v in zip(SAVED, before) if m.x[i] != v]


print(' n   moves  instructions  stack bytes')
for n in (1, 2, 3, 10, 14):
    m, moves, broken = call(text, n)
    assert moves == 2 ** n - 1 and not broken
    print(f'{n:2} {moves:7} {m.done:13} {(1 << 16) - m.low:12}')

frames = []


def watch(m):
    if m.pc == 0 and m.x[10] == 0 and not frames:           # the first time there is nothing left to move
        frames.extend((at, m.word(at + 28), m.word(at + 24)) for at in range(m.x[2], 1 << 16, 32))


m = Machine(code(assemble(text)))
m.run(0, 3, 1, 3, 2, watch=watch)
print('n = 3, deepest point, newest frame first')
for at, ra, s0 in frames:
    print(f'  sp = {at:#x}: return to {ra:#x}, caller\'s s0 = {s0}')

forgot = '\n'.join(line for line in text.splitlines() if 's0, 24(sp)' not in line)
_, moves, broken = call(forgot, 3)
print(f'without saving s0: hanoi(3) = {moves}, changed for the caller: {", ".join(broken)}')
