#!/bin/sh
# Synthesises the three adders for an iCE40 HX8K, places and routes them, and prints size and speed.
OUT=${1:-build}; mkdir -p "$OUT"
printf '%-28s%6s%8s%10s\n' '32-bit adder' LUTs carry MHz
for k in 0 1 2; do
  yosys -q -p "read_verilog -sv lab/adders.sv; chparam -set KIND $k dec_adder; synth_ice40 -top dec_adder -json $OUT/add$k.json; tee -q -o $OUT/add$k.stat stat"
  nextpnr-ice40 --hx8k --package ct256 --json "$OUT/add$k.json" --seed 1 --freq 200 --pcf-allow-unconstrained --timing-allow-fail > "$OUT/add$k.log" 2>&1
  luts=$(awk '/SB_LUT4/ {n = $2} END {print n + 0}' "$OUT/add$k.stat")
  carry=$(awk '/SB_CARRY/ {n = $2} END {print n + 0}' "$OUT/add$k.stat")
  mhz=$(grep 'Max frequency' "$OUT/add$k.log" | tail -1 | sed 's/.*: *\([0-9.]*\) MHz.*/\1/')
  case $k in 0) name='x + y (carry chain)' ;; 1) name='full adders in LUTs' ;; *) name='Kogge-Stone in LUTs' ;; esac
  printf '%-28s%6s%8s%10s\n' "$name" "$luts" "$carry" "$mhz"
done
