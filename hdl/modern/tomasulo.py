"""When each instruction issues, starts and finishes, on three machines. The classic floating-point example."""
CODE = [('ld', 'f6', 'r2'), ('ld', 'f2', 'r3'), ('mul', 'f0', 'f2', 'f4'), ('sub', 'f8', 'f6', 'f2'), ('div', 'f10', 'f0', 'f6'), ('add', 'f6', 'f8', 'f2')]
CLOCKS = {'ld': 2, 'add': 2, 'sub': 2, 'mul': 10, 'div': 40}
UNIT = {'ld': 'load', 'add': 'add', 'sub': 'add', 'mul': 'mul', 'div': 'mul'}
UNITS = {'load': 2, 'add': 1, 'mul': 1}


def run(kind, code=CODE):
    """One instruction issues per clock. A unit is busy from start to finish. Results can be used the clock after they finish.
    'in order': starts follow program order. 'scoreboard': any order, but names may clash. 'renamed': only true dependences wait."""
    issue, start, finish = [], [], []
    for i, (op, rd, *src) in enumerate(code):
        issue.append(i + 1)
        t = issue[i] + 1
        for j, (_, old, *used) in enumerate(code[:i]):
            if old in src and not any(code[k][1] == old for k in range(j + 1, i)):
                t = max(t, finish[j] + 1)                       # a true dependence
            if kind != 'renamed' and old == rd:
                t = max(t, finish[j] + 1)                       # two writers of one name
            if kind != 'renamed' and rd in used:
                t = max(t, start[j] + 1)                        # an older reader of the name
            if kind == 'in order':
                t = max(t, start[j] + 1)
        while sum(UNIT[code[j][0]] == UNIT[op] and start[j] <= t <= finish[j] for j in range(i)) >= UNITS[UNIT[op]]:
            t += 1
        start.append(t)
        finish.append(t + CLOCKS[op] - 1)
    return start, finish


if __name__ == '__main__':
    kinds = ('in order', 'scoreboard', 'renamed')
    rows = [run(k) for k in kinds]
    print(f'{"start and finish":20}' + ''.join(f'{k:>14}' for k in kinds))
    for i, (op, *names) in enumerate(CODE):
        print(f'{op + " " + ", ".join(names):20}' + ''.join(f'{f"{s[i]} - {f[i]}":>14}' for s, f in rows))
