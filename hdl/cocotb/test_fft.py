# Compares dsp/fft_pipeline.sv with a DFT in ordinary Python numbers: same input, and then the error itself
# is examined, because an answer with 16 bits is never equal to one with 53.
import cmath
import math
import random

import cocotb
from cocotb.clock import Clock
from cocotb.triggers import FallingEdge

N, FRAMES = 64, 40
WAVE = [cmath.exp(-2j * math.pi * k / N) for k in range(N)]


def dft(x):
    return [sum(x[n] * WAVE[n * k % N] for n in range(N)) / N for k in range(N)]


async def transform(dut, frames):
    """Stream the frames in without a gap and return the results in normal order."""
    dut.rst.value, dut.valid.value = 1, 0
    for _ in range(2):
        await FallingEdge(dut.clk)
    dut.rst.value, dut.valid.value = 0, 1
    out = []
    samples = [v for x in frames for v in x] + [0] * 200
    for v in samples:
        dut.xr.value, dut.xi.value = int(v.real), int(v.imag)
        await FallingEdge(dut.clk)
        if dut.ready.value == 1:
            out.append(complex(dut.yr.value.to_signed(), dut.yi.value.to_signed()))
    place = [int(f"{k:06b}"[::-1], 2) for k in range(N)]
    return [[out[f * N + place[k]] for k in range(N)] for f in range(len(frames))]


@cocotb.test()
async def compare(dut):
    cocotb.start_soon(Clock(dut.clk, 10, "ns").start())
    pick = random.Random(1)
    turn = [2 * math.pi * 5 * n / N for n in range(N)]
    cases = {
        "impulse": [[complex(16000 if n == f % N else 0) for n in range(N)] for f in range(FRAMES)],
        "tone": [[complex(round(15000 * math.cos(t)), round(15000 * math.sin(t))) for t in turn]] * FRAMES,
        "random": [[complex(pick.randint(-20000, 20000), pick.randint(-20000, 20000)) for _ in range(N)] for _ in range(FRAMES)],
    }
    print(f"{'input':10}{'SNR (dB)':>10}{'worst':>8}{'mean error':>12}{'t':>8}")
    for name, frames in cases.items():
        got = await transform(dut, frames)
        want = [dft(x) for x in frames]
        errors = [a - b for g, w in zip(got, want) for a, b in zip(g, w)]
        parts = [p for e in errors for p in (e.real, e.imag)]
        power = sum(abs(b) ** 2 for w in want for b in w)
        mean = sum(parts) / len(parts)
        spread = math.sqrt(sum((p - mean) ** 2 for p in parts) / len(parts))
        snr = 10 * math.log10(power / sum(abs(e) ** 2 for e in errors))
        print(f"{name:10}{snr:10.1f}{max(map(abs, errors)):8.2f}{mean:12.3f}{mean / (spread / math.sqrt(len(parts))):8.1f}")
        # ten roundings, and four twiddle stages with an error of at most 2^-15 in each part of w
        bound = 10 / math.sqrt(2) + 4 * math.sqrt(2) * 2**-15 * 20000 * math.sqrt(2)
        assert max(map(abs, errors)) < bound, "outside the proven bound"
