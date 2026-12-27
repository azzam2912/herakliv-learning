#!/bin/sh
# Runs the tests again on the gates of the routed chip. usage: PDK=<sky130A folder> gates.sh <folder with chip.v>
V=$PDK/libs.ref/sky130_fd_sc_hd/verilog; OUT=$1/gates; mkdir -p "$OUT"
sed 's/^module spectrum/module chip/' "$1/chip.v" > "$OUT/chip.v"
sed -n '1,/^endmodule/p' final/spectrum.sv > "$OUT/ram.sv"
iverilog -g2012 -DGATES -DFUNCTIONAL -DUNIT_DELAY='#1' -o "$OUT/sim" "$V/primitives.v" "$V/sky130_fd_sc_hd.v" "$OUT/chip.v" "$OUT/ram.sv" final/tb_gates.sv final/tb_spectrum.sv 2> "$OUT/log"
python3 final/check.py "$OUT/sim" random constant
