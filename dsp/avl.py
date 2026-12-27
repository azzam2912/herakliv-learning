"""Search trees: sorted input ruins a plain tree, rotations repair it. Every node also knows the size of its subtree."""
from math import log2
from random import Random


class Node:
    def __init__(self, key):
        self.key, self.left, self.right, self.h, self.size = key, None, None, 1, 1


high = lambda t: t.h if t else 0
size = lambda t: t.size if t else 0


def fix(t):
    t.h, t.size = 1 + max(high(t.left), high(t.right)), 1 + size(t.left) + size(t.right)
    return t


def right(t):
    s = t.left
    t.left, s.right = s.right, t
    fix(t)
    return fix(s)


def left(t):
    s = t.right
    t.right, s.left = s.left, t
    fix(t)
    return fix(s)


def insert(t, key):
    if not t:
        return Node(key)
    if key < t.key:
        t.left = insert(t.left, key)
    else:
        t.right = insert(t.right, key)
    fix(t)
    if high(t.left) > high(t.right) + 1:
        if high(t.left.left) < high(t.left.right):
            t.left = left(t.left)
        return right(t)
    if high(t.right) > high(t.left) + 1:
        if high(t.right.right) < high(t.right.left):
            t.right = right(t.right)
        return left(t)
    return t


def kth(t, k):
    """The k-th smallest key, counting from 0."""
    while size(t.left) != k:
        if k < size(t.left):
            t = t.left
        else:
            t, k = t.right, k - size(t.left) - 1
    return t.key


def plain(keys):
    """Height of a tree without rotations."""
    root, best = {}, 0
    for key in keys:
        t, depth = root, 1
        while 'key' in t:
            t, depth = t.setdefault('right' if key > t['key'] else 'left', {}), depth + 1
        t['key'], best = key, max(best, depth)
    return best


rng = Random(3)
print('     n  order    plain  AVL  log2(n+1)  AVL at most')
for n in (100, 1000, 4000):
    limit = next(h for h in range(99) if (lambda f: f(f, h + 1))(lambda f, h: h if h < 2 else f(f, h - 1) + f(f, h - 2) + 1) > n)
    for name, keys in ('sorted', list(range(n))), ('random', rng.sample(range(n), n)):
        root = None
        for k in keys:
            root = insert(root, k)
        assert [kth(root, k) for k in range(0, n, 7)] == list(range(0, n, 7))
        print(f'{n:6}  {name}{plain(keys):7}{root.h:5}{log2(n + 1):11.1f}{limit:13}')
print('fewest nodes in an AVL tree of height 1, 2, ...:', *(lambda s: [s.append(s[-1] + s[-2] + 1) or s[-1] for _ in range(9)])([0, 0]))
