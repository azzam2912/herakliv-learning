"""Shortest paths three ways, and a maze router that looks towards its goal."""
from heapq import heappop, heappush
from random import Random


def dijkstra(graph, start, guess=lambda v: 0, goal=None):
    """With guess = 0 this is Dijkstra. A guess of the remaining distance turns it into A*."""
    dist, done, heap = {start: 0}, set(), [(guess(start), start)]
    while heap:
        _, u = heappop(heap)
        if u in done:
            continue
        done.add(u)
        if u == goal:
            break
        for v, w in graph(u):
            if v not in done and dist[u] + w < dist.get(v, float('inf')):
                dist[v] = dist[u] + w
                heappush(heap, (dist[v] + guess(v), v))
    return dist, len(done)


def bellman_ford(edges, n, start):
    """Returns distances and the number of rounds, or None if a negative loop can be reached."""
    dist = [float('inf')] * n
    dist[start] = 0
    for k in range(n):
        changed = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v], changed = dist[u] + w, True
        if not changed:
            return dist, k
    return None, n


edges = [(0, 1, 4), (0, 2, 5), (2, 1, -3), (1, 3, 2)]
near = lambda u: [(v, w) for a, v, w in edges if a == u]
print('Bellman-Ford:', bellman_ford(edges, 4, 0)[0], ' Dijkstra:', [dijkstra(near, 0)[0][v] for v in range(4)], '(wrong: one weight is negative)')
print('with a loop of weight -1:', bellman_ford(edges + [(3, 2, 0)], 4, 0)[0])

SIZE = 60
rng = Random(8)
for share in (0, 0.2, 0.35):
    wall = {(x, y) for x in range(SIZE) for y in range(SIZE) if rng.random() < share} - {(5, 30), (54, 33)}
    grid = lambda p: [(q, 1) for q in ((p[0] + 1, p[1]), (p[0] - 1, p[1]), (p[0], p[1] + 1), (p[0], p[1] - 1)) if 0 <= q[0] < SIZE and 0 <= q[1] < SIZE and q not in wall]
    goal = (54, 33)
    far = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])
    (d1, n1), (d2, n2) = dijkstra(grid, (5, 30), goal=goal), dijkstra(grid, (5, 30), far, goal)
    print(f'{share:4.0%} blocked: length {d1.get(goal)} and {d2.get(goal)}, cells visited {n1} without a guess, {n2} with')
