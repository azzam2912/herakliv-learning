# Draws a routed DEF: cells and wires, in the colours of the site. usage: draw.py chip.def cells.lef out.png  (needs Pillow)
import re, sys
from PIL import Image, ImageDraw
text = open(sys.argv[1]).read(); size = {}
for name, w, h in re.findall(r'MACRO (\S+)\n.*?SIZE\s+([\d.]+) BY\s+([\d.]+)', open(sys.argv[2]).read(), re.S): size[name] = float(w), float(h)
side = float(re.search(r'DIEAREA \( 0 0 \) \( (\d+)', text)[1]) / 1000
S = 1280; k = S / side; at = lambda x, y: (x * k, S - y * k)
image = Image.new('RGB', (S, S), '#FFFDF8'); draw = ImageDraw.Draw(image)
def cell(kind):
    if 'fill' in kind or 'tap' in kind: return None
    return '#C58F3A' if '__df' in kind else '#A8324A' if 'clkbuf' in kind else '#DDE2EC'
for kind, x, y in re.findall(r'- \S+ (sky130_\S+) .*?(?:PLACED|FIXED) \( (\d+) (\d+) \)', text[text.index('COMPONENTS'):text.index('END COMPONENTS')]):
    colour = cell(kind)
    if colour: (w, h), (x, y) = size[kind], (int(x) / 1000, int(y) / 1000); draw.rectangle([at(x, y + h), at(x + w, y)], fill=colour, outline='#FFFDF8')
layer = {'met1': '#2E3A55', 'met2': '#3F7A5C', 'met3': '#7A5417', 'met4': '#7A1F33', 'met5': '#6B6E7A'}
wires = Image.new('RGBA', (S, S), (0, 0, 0, 0)); pen = ImageDraw.Draw(wires)
for name, x1, y1, x2, y2 in re.findall(r'(met\d) (?:TAPER )?(?:TAPERRULE \S+ )?\( (\d+) (\d+)(?: \d+)? \) \( (\d+|\*) (\d+|\*)(?: \d+)? \)', text[text.index('\nNETS'):]):
    a = int(x1) / 1000, int(y1) / 1000; b = a[0] if x2 == '*' else int(x2) / 1000, a[1] if y2 == '*' else int(y2) / 1000
    pen.line([at(*a), at(*b)], fill=layer[name] + 'C0', width=1)
image.paste(wires, (0, 0), wires); image.quantize(32).save(sys.argv[3])
