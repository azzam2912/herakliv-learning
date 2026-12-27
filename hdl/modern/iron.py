"""What a transistor budget and a power budget allow, generation after generation."""

def generations(count=6, dennard=True, s=0.7, leak_stop=1):
    """Each generation shrinks lengths by s. With Dennard scaling the voltage shrinks too; without it, voltage stays."""
    rows, n, f, c, v = [], 1.0, 1.0, 1.0, 1.0
    for g in range(count):
        rows.append((g, n, f, n * c * v * v * f))
        n, f, c = n / s ** 2, f / s, c * s
        v = v * s if dennard else v
    return rows


def best_core(budget, f, power=1.0):
    """Speed-up of n cores of size r out of `budget` units, where a core of size r runs serial code sqrt(r) times faster (Pollack)."""
    speed = lambda r: 1 / ((1 - f) / r ** 0.5 + f * r / (r ** 0.5 * budget))
    r = max((2 ** (k / 8) for k in range(0, 200) if 2 ** (k / 8) <= budget), key=speed)
    return r, speed(r)


if __name__ == '__main__':
    print('generation  transistors  clock   power, voltage shrinks   power, voltage fixed   share that may switch')
    for a, b in zip(generations(), generations(dennard=False)):
        print(f'{a[0]:10}{a[1]:13.1f}{a[2]:7.2f}{a[3]:25.2f}{b[3]:23.2f}{100 / b[3]:23.0f}%')
    print('256 units of area: best core size and speed-up')
    for f in (0.5, 0.9, 0.99, 0.999):
        r, s = best_core(256, f)
        print(f'  {100 * f:5.1f}% parallel: cores of {r:6.1f} units, {256 / r:6.1f} of them, {s:6.1f} times faster')
