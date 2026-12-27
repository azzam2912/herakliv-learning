# Plants one bug at a time in spectrum.sv and asks which checks notice. usage: mutants.py <folder for files>
import os, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from check import TESTS, run
where = sys.argv[1]; text = open('final/spectrum.sv').read()
MUTANTS = [
    ('halfway always rounds up',       "near[0] & (y[14:0] != 15'h4000)", 'near[0]'),
    ('bits cut off, not rounded',      "(y + 35'sd16384) >>> 15", 'y >>> 15'),
    ('-sin instead of sin',            "angle - 10'd256", "angle + 10'd256"),
    ('cosine of 90 degrees not zero',  "zero ? 16'sd0 :", ''),
    ('window angle one too far',       'angle = j; end', "angle = j + 1'b1; end"),
    ('imaginary part of window kept',  "{sum[31:16], 16'd0}", 'sum'),
    ('stage 9 uses stage 8 angles',    "<< (4'd9 - s)", "<< (s == 9 ? 4'd1 : 4'd9 - s)"),
    ('one stage too few',              's == 9', 's == 8'),
    ('p and q swapped when writing',   't[0] ? q1 : p1', 't[0] ? p1 : q1'),
    ('ring starts one sample late',    'base <= head;', "base <= head + 1'b1;"),
    ('frame every 1024, not 512',      '(full && head == 511)', "1'b0"),
    ('power loses its top bits',       'assign u0 = pr[31:0]', "assign u0 = {4'd0, pr[27:0]}"),
    ('log: 2 bits below the first 1',  'top, u5[30:28]', "top, u5[30:29], 1'b0"),
    ('product one bit too narrow',     'm <= u * v;', 'm <= {{2{m[30]}}, 30\'(u * v)};'),
]
IV = 'iverilog -g2012 -o {0}/mut {0}/mut.sv final/tb_spectrum.sv'
VL = 'verilator --binary --assert -Wno-fatal -Wno-WIDTH -Wno-TIMESCALEMOD --Mdir {0}/mutr -o sim --top-module tb_rules {0}/mut.sv final/rules.sv final/tb_rules.sv'
quiet = dict(shell=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print(f'{"bug":<32}' + ''.join(f'{t:>10}' for t in TESTS) + f'{"rules":>10}')
for name, old, new in [('(none)', '', '')] + MUTANTS:
    assert not old or text.count(old) == 1, name
    open(f'{where}/mut.sv', 'w').write(text.replace(old, new) if old else text)
    subprocess.run(IV.format(where), check=True, **quiet)
    seen = [run(f'{where}/mut', 'mut', x, where)[1] for x in TESTS.values()]
    subprocess.run(VL.format(where), check=True, **quiet)
    broken = subprocess.run(f'{where}/mutr/sim', **quiet).returncode != 0
    print(f'{name:<32}' + ''.join(f'{v or "-":>10}' for v in seen) + f'{"broken" if broken else "-":>10}', flush=True)
