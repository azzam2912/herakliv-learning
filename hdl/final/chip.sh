#!/bin/sh
# The engine as a chip in the open SKY130 process (130 nm): synthesis with Yosys, everything else with OpenROAD.
# The two memories stay outside: their pins become pins of the chip, except the clock. That one must not run through
# the chip as a plain wire from input to output, because the step that adds buffers at the pins then cuts it loose.
# usage: PDK=<sky130A folder> chip.sh <period in ns> <output folder>
T=$1; OUT=$2; mkdir -p "$OUT"
LIB=$PDK/libs.ref/sky130_fd_sc_hd/lib/sky130_fd_sc_hd__tt_025C_1v80.lib
# Leave out the cells that are not meant for ordinary logic.
awk 'NR == FNR {skip["\"" $1 "\""] = 1; next}
     /^ *cell *\(/ {split($0, a, /[()]/); name = a[2]; gsub(/ /, "", name); off = (name in skip) || name ~ /lpflow|probe|dlclk|edf|sdf|sedf/}
     !off || /^}/ {print}' "$PDK/libs.tech/openlane/sky130_fd_sc_hd/no_synth.cells" "$LIB" > "$OUT/cells.lib"
yosys -q -p "read_verilog -sv final/spectrum.sv; hierarchy -top spectrum; blackbox *ram*
  synth -top spectrum -flatten; expose -evert t:*ram*; delete -port w:*.clk
  dfflibmap -liberty $OUT/cells.lib; abc -D ${T}000 -liberty $OUT/cells.lib
  setundef -zero; hilomap -hicell sky130_fd_sc_hd__conb_1 HI -locell sky130_fd_sc_hd__conb_1 LO; splitnets; opt_clean -purge
  tee -q -o $OUT/cells.txt stat -liberty $OUT/cells.lib; write_verilog -noattr -noexpr -nohex $OUT/cells.v" > "$OUT/yosys.log" 2>&1
T=$T OUT=$OUT "${OPENROAD:-openroad}" -exit final/chip.tcl > "$OUT/openroad.log" 2>&1
