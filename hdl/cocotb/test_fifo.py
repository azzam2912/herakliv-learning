# Random traffic for verilog/sync_fifo.v, checked against a Python list.
import random

import cocotb
from cocotb.clock import Clock
from cocotb.triggers import FallingEdge, Timer


@cocotb.test()
async def random_traffic(dut):
    cocotb.start_soon(Clock(dut.clk, 10, "ns").start())
    dut.rst.value, dut.push.value, dut.pop.value = 1, 0, 0
    for _ in range(2):
        await FallingEdge(dut.clk)
    dut.rst.value = 0
    model, reads = [], 0
    for _ in range(5000):
        push, pop, din = random.getrandbits(1), random.getrandbits(1), random.getrandbits(8)
        dut.push.value, dut.pop.value, dut.din.value = push, pop, din
        await Timer(1, "ns")
        assert int(dut.full.value) == (len(model) == 4)
        assert int(dut.empty.value) == (not model)
        if model:
            assert int(dut.dout.value) == model[0]
        take = push and len(model) < 4
        if pop and model:
            model.pop(0)
            reads += 1
        if take:
            model.append(din)
        await FallingEdge(dut.clk)
    print(f"5000 cycles, {reads} words read, 0 errors")
