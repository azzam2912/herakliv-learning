"""What NumPy does inside: one flat row of numbers, a shape and strides. No packages needed."""
from math import cos, exp, pi


class Array:
    def __init__(self, data, shape, strides=None, start=0):
        self.data, self.shape, self.start = data, shape, start
        self.strides = strides or (shape[1], 1)

    def __getitem__(self, at):
        i, j = at
        return self.data[self.start + i * self.strides[0] + j * self.strides[1]]

    def rows(self):
        return [[self[i, j] for j in range(self.shape[1])] for i in range(self.shape[0])]

    @property
    def T(self):                                   # no number moves
        return Array(self.data, self.shape[::-1], self.strides[::-1], self.start)

    def every_second_column(self):                 # no number moves here either
        return Array(self.data, (self.shape[0], (self.shape[1] + 1) // 2), (self.strides[0], 2 * self.strides[1]), self.start)


a = Array(list(range(12)), (3, 4))
print("a       ", a.rows(), "strides", a.strides)
print("a.T     ", a.T.rows(), "strides", a.T.strides)
print("a[:,::2]", a.every_second_column().rows(), "strides", a.every_second_column().strides)
a.data[4] = 99
print("after a[1,0] = 99, a.T[0,1] is", a.T[0, 1])
print()


def plot(ys, low, high, height=11):
    """A plot in letters: every column is one sample."""
    grid = [[" "] * len(ys) for _ in range(height)]
    for j, y in enumerate(ys):
        grid[round((high - y) / (high - low) * (height - 1))][j] = "*"
    for i, row in enumerate(grid):
        print(f"{high - i * (high - low) / (height - 1):5.1f} |" + "".join(row).rstrip())


t = [k / 60 * 4 for k in range(61)]
print("exp(-t/2) cos(2 pi t), t from 0 to 4")
plot([exp(-x / 2) * cos(2 * pi * x) for x in t], -1, 1)
