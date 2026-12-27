"""A list that moves to a larger block when full: how much is copied, and how much memory stands empty?"""
from math import floor


def grow(n, factor):
    size = copies = 0
    room = 1
    worst = 0
    for _ in range(n):
        if size == room:
            room = max(room + 1, floor(room * factor))
            copies += size
            worst = max(worst, size)
        size += 1
    return copies / n, worst, room / size


def add(n, step):
    """Always the same number of new places."""
    return sum(range(step, n, step)) / n


print('factor  copies per item  longest single step  room / size')
for g in (1.125, 1.5, 2, 4):
    c, w, r = grow(1_000_000, g)
    print(f'{g:6}{c:17.2f}{w:21}{r:13.2f}')
print(f'+1000 places each time: {add(1_000_000, 1000):.1f} copies per item')


def thrash(n, shrink_at):
    """Doubles when full, halves when the used share falls to shrink_at; then add and remove one item in turn."""
    size, room, copies = n, n, 0
    for i in range(1000):
        if i % 2 == 0:
            if size == room:
                room, copies = 2 * room, copies + size
            size += 1
        else:
            size -= 1
            if size <= shrink_at * room:
                room, copies = room // 2, copies + size
    return copies


for s in (0.5, 0.25):
    print(f'1000 steps around size 4096, halving at {s}: {thrash(4096, s)} copies')
