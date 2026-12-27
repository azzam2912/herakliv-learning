"""Networks on a chip: packets, small buffers, and nobody allowed to drop anything."""
import random

class Network:
    """nodes, links {(node, direction): node}, and a route(node, packet) that names the next direction (None: arrived)."""
    def __init__(self, nodes, links, route, room, seed):
        self.links, self.route, self.room, self.rng = links, route, room, random.Random(seed)
        self.nodes = nodes; self.into = {n: [] for n in nodes}
        for (n, d), m in links.items(): self.into[m].append((n, d))
        self.buffer = {e: [] for e in links}; self.source = {n: [] for n in nodes}
        self.turn = {e: 0 for e in links}; self.arrived = []; self.time = 0
    def step(self, load, new_packet):
        for n in self.nodes:
            if self.rng.random() < load: self.source[n].append(new_packet(n, self.rng, self.time))
        heads = {}                                      # who wants which link
        moves = 0
        for n in self.nodes:
            for q in [self.buffer[e] for e in self.into[n]] + [self.source[n]]:
                if q:
                    d = self.route(n, q[0])
                    if d is None: self.arrived.append(self.time - q.pop(0)['born']); moves += 1
                    else: heads.setdefault((n, d), []).append(q)
        full = {e for e, q in self.buffer.items() if len(q) >= self.room}
        for e, queues in heads.items():
            if e not in full:
                self.turn[e] += 1; q = queues[self.turn[e] % len(queues)]
                self.buffer[e].append(q.pop(0)); moves += 1
        self.time += 1
        return moves

def ring(n, room, seed, load=0.6):
    net = Network(range(n), {(i, '+'): (i + 1) % n for i in range(n)}, lambda i, p: None if p['to'] == i else '+', room, seed)
    make = lambda i, rng, t: {'to': (i + rng.randrange(1, n)) % n, 'born': t}
    for _ in range(20000):
        if net.step(load, make) == 0 and any(net.source.values()): return net.time
    return None

def mesh(k, load, mixed, seed, clocks=3000):
    nodes = [(x, y) for x in range(k) for y in range(k)]
    step = {'E': (1, 0), 'W': (-1, 0), 'N': (0, 1), 'S': (0, -1)}
    links = {((x, y), d): (x + a, y + b) for x, y in nodes for d, (a, b) in step.items() if 0 <= x + a < k and 0 <= y + b < k}
    def route(n, p):
        (x, y), (u, v) = n, p['to']
        along_x, along_y = 'E' if u > x else 'W' if u < x else None, 'N' if v > y else 'S' if v < y else None
        return (along_x or along_y) if p['x first'] else (along_y or along_x)
    net = Network(nodes, links, route, 4, seed)
    make = lambda n, rng, t: {'to': (rng.randrange(k), rng.randrange(k)), 'born': t, 'x first': not mixed or rng.random() < 0.5}
    for t in range(clocks):
        if net.step(load, make) == 0 and t > 100: return None, net.time
        if t == clocks // 3: net.arrived.clear()
    return sum(net.arrived) / len(net.arrived), len(net.arrived) / (k * k * (clocks - clocks // 3 - 1))

if __name__ == '__main__':
    print('ring of 8, buffers of 4: stuck after clock', ', '.join(str(ring(8, 4, s)) for s in range(5)))
    print('8 x 8 mesh, first along x, then along y')
    print('   load   delivered   mean delay')
    for load in (0.05, 0.2, 0.3, 0.4, 0.45, 0.6):
        delay, rate = mesh(8, load, False, 1)
        print('%7.2f%11.3f%13.1f' % (load, rate, delay))
    print('half of the packets first along y, load 0.45: stuck after clock', ', '.join(str(mesh(8, 0.45, True, s)[1]) for s in range(3)))
