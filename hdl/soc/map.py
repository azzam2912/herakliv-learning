"""Technology mapping by dynamic programming: a 16-bit adder made of NANDs, covered with seven kinds of cells."""

# A signal is a pair (node, inverted?). A node is a NAND of two signals, or an input (None).
nodes, index = [], {}
def make_input(): nodes.append(None); return len(nodes) - 1, False
def nand(a, b):
    key = tuple(sorted((a, b)))
    if key not in index: index[key] = len(nodes); nodes.append(key)
    return index[key], False
inv = lambda s: (s[0], not s[1])
xor = lambda a, b: nand(nand(a, inv(b)), nand(inv(a), b))

def adder(n):
    outs, carry = [], None
    for i in range(n):
        a, b = make_input(), make_input()
        half, both = xor(a, b), nand(a, b)
        if carry is None: outs.append(half); carry = inv(both)
        else: outs.append(xor(half, carry)); carry = nand(both, nand(half, carry))
    return outs + [carry]

# name: (area, delay, pattern). Letters are inputs, N is a NAND, I an inversion.
N, I = (lambda a, b: ('N', a, b)), (lambda a: ('I', a))
INVERTER = ('INV', 1, 1.0)
CELLS = {'NAND2': (2, 1.4, N('A', 'B')), 'NOR2': (2, 1.7, I(N(I('A'), I('B')))), 'NAND3': (3, 1.9, N('A', I(N('B', 'C')))),
         'AOI21': (3, 2.0, I(N(N('A', 'B'), I('C')))), 'OAI21': (3, 2.0, N(N(I('A'), I('B')), 'C')), 'XOR2': (5, 2.8, N(N('A', I('B')), N(I('A'), 'B')))}

def match(pattern, s, bound, inside, top=True):
    """All ways to lay the pattern on signal s. inside(v): may a cell swallow node v?"""
    if isinstance(pattern, str):
        if bound.get(pattern, s) == s: yield {**bound, pattern: s}
    elif pattern[0] == 'I': yield from match(pattern[1], inv(s), bound, inside, top)
    elif not s[1] and nodes[s[0]] and (top or inside(s[0])):
        for x, y in (nodes[s[0]], nodes[s[0]][::-1]):
            for b in match(pattern[1], x, bound, inside, False): yield from match(pattern[2], y, b, inside, False)

def cover(outs, better, inside, cells, trees=False):
    """The best cell for every signal, inputs first: whatever feeds a cell is already as good as it gets.
    With trees, a node used more than once is built a single time and is then free for everybody."""
    best = {}
    for v, n in enumerate(nodes):
        for s in ((v, False), (v, True)):
            found = [] if n else ([(0, 0.0, None, ())] if not s[1] else [])
            for name, (area, delay, pattern) in cells.items():
                for b in match(pattern, s, {}, inside):
                    kids = tuple(set(b.values()))
                    if any(k not in best for k in kids): continue
                    found.append((area + sum(best[k][0] for k in kids), delay + max(best[k][1] for k in kids), name, kids))
            if found: best[s] = min(found, key=lambda f: better(*f[:2]))
        for s in ((v, False), (v, True)):
            if inv(s) in best:
                turned = (best[inv(s)][0] + INVERTER[1], best[inv(s)][1] + INVERTER[2], 'INV', (inv(s),))
                if s not in best or better(*turned[:2]) < better(*best[s][:2]): best[s] = turned
        if trees and n and uses[v] > 1:
            s = min((t for t in ((v, False), (v, True)) if best[t][2] != 'INV'), key=lambda t: best[t][0])
            best[s] = (0, *best[s][1:]); best[inv(s)] = (INVERTER[1], best[s][1] + INVERTER[2], 'INV', (s,))
    used, todo = {}, list(outs)
    while todo:
        s = todo.pop()
        if s not in used and best[s][2]: used[s] = best[s][2]; todo += best[s][3]
    area = {'INV': INVERTER[1], **{c: cells[c][0] for c in cells}}
    return sum(area[c] for c in used.values()), max(best[o][1] for o in outs), used

def table_depth(outs, k):
    """Fewest levels of k-input tables, from all sets of at most k signals that cut a node off from the inputs."""
    cuts, level = {}, {}
    for v, n in enumerate(nodes):
        level[v], cuts[v] = 0, [frozenset([v])]
        if n:
            sets = {a | b for a in cuts[n[0][0]] for b in cuts[n[1][0]] if len(a | b) <= k}
            level[v] = 1 + min(max(level[x] for x in s) for s in sets)
            cuts[v] = sorted(sets, key=lambda s: (max(level[x] for x in s), len(s), sorted(s)))[:150] + [frozenset([v])]
    return max(level[o[0]] for o in outs)

outs = adder(16)
uses = [0] * len(nodes)
for n in nodes:
    for kid in n or (): uses[kid[0]] += 1
for o in outs: uses[o[0]] += 1
uses = [max(1, u) for u in uses]
print('16-bit adder, %d NAND gates before mapping' % sum(n is not None for n in nodes))
print('%-32s%5s%8s   cells' % ('', 'area', 'delay'))
for name, better, inside, names, trees in [('NAND2 and INV only', lambda a, d: (a, d), lambda v: False, ['NAND2'], True), ('smallest area, tree by tree', lambda a, d: (a, d), lambda v: uses[v] == 1, CELLS, True),
                                    ('smallest delay', lambda a, d: (d, a), lambda v: True, CELLS, False)]:
    area, delay, used = cover(outs, better, inside, {c: CELLS[c] for c in names}, trees)
    kinds = list(used.values())
    print('%-32s%5d%8.1f   %s' % (name, area, delay, ', '.join('%d %s' % (kinds.count(c), c) for c in ['INV', *CELLS] if c in kinds)))
print('levels of tables with 3, 4 and 6 inputs: %d, %d, %d' % tuple(table_depth(outs, k) for k in (3, 4, 6)))
