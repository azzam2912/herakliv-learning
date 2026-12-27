"""One processor, tasks that come back every T ms and need C ms: who misses a deadline?"""
from fractions import Fraction as F
from math import ceil, lcm

SETS = {'light': [(1, 4), (2, 6), (1, 12)], 'harmonic': [(1, 2), (1, 4), (2, 8)], 'above the bound': [(2, 5), (4, 7)], 'still fine': [(1, 3), (1, 5), (4, 15)], 'full': [(2, 4), (3, 6)]}


def simulate(tasks, rule):
    """Clock by clock over one full pattern. Returns the worst response time of each task, or None if a deadline is missed."""
    end = lcm(*(t for _, t in tasks))
    jobs, worst = [], [0] * len(tasks)
    for now in range(end + 1):
        for i, (c, t) in enumerate(tasks):
            if any(j[0] == i and j[1] <= now for j in jobs):
                return None                                 # still busy at its deadline
            if now % t == 0 and now < end:
                jobs.append([i, now + t, c])                # task, deadline, work left
        if jobs:
            job = min(jobs, key=lambda j: (tasks[j[0]][1], j[0]) if rule == 'fixed' else (j[1], j[0]))
            job[2] -= 1
            if job[2] == 0:
                jobs.remove(job)
                worst[job[0]] = max(worst[job[0]], now + 1 - (job[1] - tasks[job[0]][1]))
    return worst


def response(tasks, i):
    """Smallest R with R = C_i + sum of ceil(R / T_j) C_j over the tasks that come more often."""
    r = tasks[i][0]
    while r <= tasks[i][1]:
        new = tasks[i][0] + sum(ceil(F(r, t)) * c for c, t in tasks[:i])
        if new == r:
            return r
        r = new
    return None


if __name__ == '__main__':
    print(f'{"tasks (C, T)":36}{"load":>6}{"bound":>7}  {"formula":14}{"fixed priority":16}earliest deadline')
    for name, tasks in SETS.items():
        n = len(tasks)
        load, bound = sum(F(c, t) for c, t in tasks), n * (2 ** (1 / n) - 1)
        show = lambda w: 'misses' if w is None or None in w else str(w)
        label = f'{name}: ' + ' '.join(f'({c},{t})' for c, t in tasks)
        print(f'{label:36}{float(load):6.3f}{bound:7.3f}  {show([response(tasks, i) for i in range(n)]):14}{show(simulate(tasks, "fixed")):16}{show(simulate(tasks, "edf"))}')
