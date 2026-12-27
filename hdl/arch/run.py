"""Runs programs on the pipeline (hdl/arch/pipe.sv) and compares every committed instruction with the reference model."""
import random
import subprocess
import sys
from pathlib import Path
from rv import Machine, assemble, noise

HERE, OUT = Path(__file__).parent, Path(sys.argv[2])
OUT.mkdir(parents=True, exist_ok=True)


def build(bypass, predict, late, *flags):
    sim = OUT / f'pipe{bypass}{predict}{late}{len(flags)}'
    subprocess.run(['iverilog', '-g2012', *flags, f'-Ptb_pipe.BYPASS={bypass}', f'-Ptb_pipe.PREDICT={predict}', f'-Ptb_pipe.LATE={late}', '-o', sim, HERE / 'pipe.sv', HERE / 'tb_pipe.sv'], check=True, stderr=subprocess.DEVNULL)
    return sim


def run(sim, program, data=()):
    """(clocks, instructions, stalls, flushes, memory of the model), or a message about the first difference."""
    files = [OUT / 'rom.hex', OUT / 'ram.hex', OUT / 'commits.txt']
    files[0].write_text('\n'.join(f'{w:08x}' for w in program))
    files[1].write_text('\n'.join(f'{w:08x}' for w in data) or '0')
    subprocess.run(['vvp', sim, *(f'+{k}={f}' for k, f in zip(('rom', 'ram', 'log'), files))], check=True, stdout=subprocess.DEVNULL)
    lines = files[2].read_text().splitlines()
    model = Machine(program, data)
    for n, line in enumerate(lines[:-1]):
        pc, rd, value, addr, word = model.step()
        want = f'{pc:08x} {rd} {value:08x} {int(addr is not None)} {addr or 0:08x} {word:08x}'
        if line != want:
            return f'instruction {n}, pc {pc:x}: got {line}, want {want}'
    return tuple(map(int, lines[-1].split()[1:])) + (model.ram,)


def data_for(name):
    r = random.Random(1)
    if name == 'list':                                      # 64 nodes in random order, node 0 first
        order = [0] + r.sample(range(1, 64), 63)
        ram = [0] * 128
        for here, after in zip(order, order[1:] + [0]):
            ram[2 * here:2 * here + 2] = [8 * after, here]
        return ram
    return [r.randrange(1 << 31) for _ in range(64)]


def source(name):
    return assemble((HERE / f'{name}.s').read_text())


def table():
    kinds = [('wait', 0, 0, 0), ('bypass', 1, 0, 0), ('and guess', 1, 1, 0), ('repair late', 1, 1, 1)]
    sims = [build(*k) for _, *k in kinds]
    print(f'{"clocks per instruction":24}' + ''.join(f'{k:>14}' for k, *_ in kinds))
    for name in ('sort', 'list', 'crc', 'fib'):
        rows = [run(s, source(name), data_for(name)) for s in sims]
        assert not any(isinstance(r, str) for r in rows), rows
        print(f'{name + ", " + str(rows[0][1]) + " done":24}' + ''.join(f'{r[0] / r[1]:14.3f}' for r in rows))
    print('stalls and wrong guesses per 100 instructions')
    for name in ('sort', 'list', 'crc', 'fib'):
        rows = [run(s, source(name), data_for(name)) for s in sims]
        print(f'{name:24}' + ''.join(f'{100 * r[2] / r[1]:8.1f}{100 * r[3] / r[1]:6.1f}' for r in rows))


def noisy(count=40):
    for b, p, late, *flags in ((0, 0, 0), (1, 0, 0), (1, 1, 0), (1, 1, 1), (1, 1, 1, '-DIMPRECISE')):
        sim, total = build(b, p, late, *flags), 0
        for seed in range(count):
            r = run(sim, assemble(noise(seed)), data_for('sort'))
            if isinstance(r, str):
                print(f'{flags[0][2:]}, program {seed}: {r}')
                break
            total += r[1]
        else:
            print(f'BYPASS={b} PREDICT={p} LATE={late}: {count} random programs, {total} instructions, no difference')


def emulate():
    clocks, count, _, _, ram = run(build(1, 1, 1), source('emulate'))
    print(f'sum of squares {ram[0]}, {count} instructions in {clocks} clocks')


{'table': table, 'noisy': noisy, 'emulate': emulate}[sys.argv[1]]()
