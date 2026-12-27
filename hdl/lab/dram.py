# A memory controller with one queue: serve the oldest request, or the oldest one whose row is already open?
import random

BANKS = 4
RCD, RP, CAS, BURST = 14, 14, 14, 4  # in ns: open a row, close a row, first data, one burst of 64 bytes


def requests(count, chance_same, seed):
    """Two programs reading at once; each stays in its row with the given chance."""
    rng = random.Random(seed)
    place = [(0, 0), (1, 0)]
    out = []
    for n in range(count):
        who = n % 2
        if rng.random() > chance_same:
            place[who] = (rng.randrange(BANKS), rng.randrange(1000))
        out.append(place[who])
    return out


def serve(queue, window):
    """Time to serve everything; `window` is how many waiting requests the controller may look at."""
    open_row = [None] * BANKS
    ready = [0] * BANKS  # when each bank can take its next command
    bus = 0  # when the data wires are free
    now = 0  # when the controller makes its next choice
    waiting = list(queue)
    hits = 0
    while waiting:
        seen = waiting[:window]
        pick = next((i for i, (b, r) in enumerate(seen) if open_row[b] == r), 0)
        bank, row = waiting.pop(pick)
        start = max(ready[bank], now)
        if open_row[bank] == row:
            hits += 1
        else:
            start += (RP if open_row[bank] is not None else 0) + RCD
            open_row[bank] = row
        first = max(start + CAS, bus)
        bus = first + BURST
        now = first - CAS
        ready[bank] = now + BURST
    return bus, hits


N = 20000
print("requests that look ahead   row hits   GB/s   share of the peak")
for same in (0.9, 0.5, 0.0):
    for window in (1, 16):
        time, hits = serve(requests(N, same, 1), window)
        rate = N * 64 / time
        print(f"stay {same:.0%}, window {window:2d}      {hits / N:7.1%}  {rate:6.2f}   {rate / (64 / BURST):6.1%}")
