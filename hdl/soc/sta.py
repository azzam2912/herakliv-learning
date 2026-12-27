"""Static timing analysis against the truth: a 9-bit carry-skip adder, three blocks of three bits.
A path is only real if some input makes it matter. Here all 2^19 inputs are tried at once, one bit each."""
DELAY = {'and': 1, 'or': 1, 'xor': 2, 'mux': 2}
INPUTS = 19
ALL = (1 << (1 << INPUTS)) - 1
gates = {}                                              # name: (kind, inputs...), in topological order

def variable(k):                                        # bit v of this number is bit k of v
    x, width = ((1 << (1 << k)) - 1) << (1 << k), 2 << k
    while width < 1 << INPUTS: x |= x << width; width *= 2
    return x

names = ['cin'] + [f'{x}{i}' for i in range(9) for x in 'ab']
c = 'cin'
for block in range(3):
    start, chain = c, c
    for i in range(3 * block, 3 * block + 3):
        gates[f'p{i}'] = ('xor', f'a{i}', f'b{i}'); gates[f'g{i}'] = ('and', f'a{i}', f'b{i}')
        gates[f's{i}'] = ('xor', f'p{i}', chain)
        gates[f't{i}'] = ('and', f'p{i}', chain); gates[f'c{i}'] = ('or', f'g{i}', f't{i}'); chain = f'c{i}'
    k = 3 * block
    gates[f'q{block}'] = ('and', f'p{k}', f'p{k+1}'); gates[f'P{block}'] = ('and', f'q{block}', f'p{k+2}')
    gates[f'skip{block}'] = ('mux', f'P{block}', chain, start); c = f'skip{block}'    # P ? start : chain

# 1. what a timing tool does: the longest path, whatever the signals are
late, via = {n: 0 for n in names}, {}
for g, (kind, *ins) in gates.items():
    via[g] = max(ins, key=late.get); late[g] = late[via[g]] + DELAY[kind]

# 2. the truth: known[t] = (inputs for which the signal is surely 0 by time t, surely 1 by time t)
exact = {n: (ALL ^ variable(k), variable(k)) for k, n in enumerate(names)}
memo = {}
def known(n, t):
    if t < 0: return 0, 0
    if n in exact: return exact[n]
    t = min(t, late[n])
    if (n, t) not in memo:
        kind, *ins = gates[n]
        v = [known(i, t - DELAY[kind]) for i in ins]
        if kind == 'and': r = v[0][0] | v[1][0], v[0][1] & v[1][1]
        elif kind == 'or': r = v[0][0] & v[1][0], v[0][1] | v[1][1]
        elif kind == 'xor': r = v[0][0] & v[1][0] | v[0][1] & v[1][1], v[0][0] & v[1][1] | v[0][1] & v[1][0]
        else: r = tuple(v[0][0] & v[1][b] | v[0][1] & v[2][b] | v[1][b] & v[2][b] for b in (0, 1))
        memo[n, t] = r
    return memo[n, t]
def settles(n):
    t = 0
    while sum(known(n, t)) != ALL: t += 1
    return t

print('output   longest path   real delay')
for n in ['s2', 'skip0', 's5', 'skip1', 's8', 'skip2']: print('%-7s%10d%14d' % (n, late[n], settles(n)))
path, n = [], 's8'
while n in via: path.append(n); n = via[n]
print('longest path to s8:', ' '.join([n] + path[::-1]))
