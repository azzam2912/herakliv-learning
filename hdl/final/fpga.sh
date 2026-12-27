#!/bin/sh
# The whole analyser on an iCE40 UP5K, the chip of small boards that cost a few coffees: size and speed.
OUT=${1:-build}; mkdir -p "$OUT"
yosys -q -p "read_verilog -sv final/cic.sv final/spectrum.sv final/screen.sv final/analyser.sv
  synth_ice40 -dsp -top analyser -json $OUT/analyser.json; tee -q -o $OUT/analyser.stat stat" > /dev/null 2>&1
awk '/SB_LUT4/ {l = $2} /SB_DFF/ {f += $2} /SB_MAC16/ {m = $2} /SB_RAM40/ {r = $2}
     END {printf "%d LUTs of 5280, %d flip-flops, %d multiplier of 8, %d memories of 30\n", l, f, m, r}' "$OUT/analyser.stat"
for seed in 1 2 3; do
  nextpnr-ice40 --up5k --package sg48 --json "$OUT/analyser.json" --seed $seed --freq 25 --pcf-allow-unconstrained --timing-allow-fail > "$OUT/analyser$seed.log" 2>&1
  echo "placement $seed: $(grep 'Max frequency' "$OUT/analyser$seed.log" | tail -1 | sed 's/.*: *\([0-9.]*\) MHz.*/\1/') MHz"
done
