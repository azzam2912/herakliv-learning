#!/bin/sh
# Synthesises the one-cycle core and four pipelines for an iCE40 HX8K, places and routes them, and prints size and speed.
OUT=${1:-build}; mkdir -p "$OUT"
printf '%-24s%8s%8s\n' 'on an iCE40 HX8K' LUTs MHz
for k in one bypass predict late both; do
  case $k in
    one) files="cpu/cpu.sv cpu/fpga.sv"; top=fpga; set=""; name='one cycle' ;;
    bypass) files="arch/pipe.sv arch/fpga.sv"; top=fpga_pipe; set="chparam -set PREDICT 0 -set LATE 0 fpga_pipe;"; name='pipeline' ;;
    predict) files="arch/pipe.sv arch/fpga.sv"; top=fpga_pipe; set="chparam -set LATE 0 fpga_pipe;"; name='and guess' ;;
    late) files="arch/pipe.sv arch/fpga.sv"; top=fpga_pipe; set="chparam -set PREDICT 0 fpga_pipe;"; name='pipeline, repair late' ;;
    both) files="arch/pipe.sv arch/fpga.sv"; top=fpga_pipe; set=""; name='and guess, repair late' ;;
  esac
  cp cpu/sum.hex "$OUT"
  yosys -q -p "read_verilog -sv $files; $set synth_ice40 -top $top -json $OUT/$k.json; tee -q -o $OUT/$k.stat stat" > /dev/null 2>&1
  nextpnr-ice40 --hx8k --package ct256 --json "$OUT/$k.json" --seed 1 --freq 60 --pcf-allow-unconstrained --timing-allow-fail > "$OUT/$k.log" 2>&1
  luts=$(awk '/SB_LUT4/ {n = $2} END {print n + 0}' "$OUT/$k.stat")
  mhz=$(grep 'Max frequency' "$OUT/$k.log" | tail -1 | sed 's/.*: *\([0-9.]*\) MHz.*/\1/')
  printf '%-24s%8s%8s\n' "$name" "$luts" "$mhz"
done
