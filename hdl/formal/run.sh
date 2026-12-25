#!/bin/sh
# formal/run.sh <name> <defines> <smtbmc options>: Verilog to SMT with Yosys, then ask z3.
yosys -q -p "read_verilog -sv -formal $2 sv/fifo.sv formal/fifo_formal.sv; prep -top fifo_formal -flatten; async2sync; memory_map; dffunmap; write_smt2 -wires ${OUT:-build}/$1.smt2" || exit 1
yosys-smtbmc -s z3 --noprogress $3 --dump-vcd "${OUT:-build}/$1.vcd" "${OUT:-build}/$1.smt2" | sed 's/^## *[0-9:]* *//' | grep -E 'step (0|1|9|11)\.\.|failed|Status'
