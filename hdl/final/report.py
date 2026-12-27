# The one-page summary of a finished chip. usage: report.py <output folder of chip.sh>
import re, sys
out = sys.argv[1]; log = open(f'{out}/openroad.log').read(); text = open(f'{out}/chip.def').read()
side = int(re.search(r'DIEAREA \( 0 0 \) \( (\d+)', text)[1]) / 1000
area, full = re.search(r'Design area (\d+) u\^2 (\d+)%', log).groups()
number = lambda name: int(re.search(rf'{name}: +(\d+)', log)[1])
wires = [int(w) for w in re.findall(r'^Total wire length = (\d+) um', log, re.M)][-1]
print(f'size       {side:.0f} x {side:.0f} um, cells {int(area) / 1e6:.4f} mm2, {full}% of the floor')
print(f'cells      {number("Sequential cells")} flip-flops, {number("Complex combinational cells")} gates, '
      f'{number("  Buffer/inverters") + number("Timing Repair Buffer/inverters")} buffers, {number("Clock buffer/inverters")} in the clock tree')
print(f'wires      {wires / 1000:.0f} mm')
print('routing    broken rules after each round: ' + ', '.join(re.findall(r'Number of violations = (\d+)', log)))
setup, hold = re.findall(r'^worst slack (-?[\d.]+)', log, re.M)[-2:]
print(f'timing     worst slack: setup {setup} ns, hold {hold} ns, over three corners')
for corner in ('slow', 'typical', 'fast'):
    rows = dict((m[0], float(m[1])) for m in re.findall(r'^(Sequential|Combinational|Clock|Total) +\S+ +\S+ +\S+ +(\S+)', log[log.index(f'corner {corner}\n'):], re.M)[:4][::-1])
    print(f'power      {corner:<8} {rows["Total"] * 1e3:.2f} mW: flip-flops {rows["Sequential"] * 1e3:.2f}, gates {rows["Combinational"] * 1e3:.2f}, clock tree {rows["Clock"] * 1e3:.2f}')
