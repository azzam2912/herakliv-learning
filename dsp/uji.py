# Stuck-at faults of the small benchmark circuit c17: which vectors catch which faults.
import random
from itertools import product

INPUTS = ["a", "b", "c", "d", "e"]
# c17 is six NAND gates. A branch such as c>g1 is the piece of wire from c to gate g1.
GATES = {"g1": ("a", "c"), "g2": ("c", "d"), "g3": ("b", "g2"), "g4": ("g2", "e"), "g5": ("g1", "g3"), "g6": ("g3", "g4")}
OUTPUTS = ("g5", "g6")
uses = [s for pair in GATES.values() for s in pair]
wires = INPUTS + list(GATES)
wires += [f"{s}>{g}" for g, pair in GATES.items() for s in pair if uses.count(s) > 1]
FAULTS = [(w, v) for w in wires for v in (0, 1)]


def run(vector, fault=(None, 0)):
    wire, stuck = fault
    value = {}
    for name, v in zip(INPUTS, vector):
        value[name] = stuck if name == wire else v
    for name, pair in GATES.items():
        pins = [stuck if f"{s}>{name}" == wire else value[s] for s in pair]
        value[name] = stuck if name == wire else 1 - (pins[0] & pins[1])
    return tuple(value[o] for o in OUTPUTS)


vectors = list(product((0, 1), repeat=5))
caught = {v: {f for f in FAULTS if run(v, f) != run(v)} for v in vectors}
print("wires:", len(wires), " faults:", len(FAULTS), " never caught:", len(FAULTS) - len(set().union(*caught.values())))

left, chosen = set(FAULTS), []
while left:
    best = max(vectors, key=lambda v: len(caught[v] & left))
    chosen.append(best)
    left -= caught[best]
    print("vector", "".join(map(str, best)), " still missing:", len(left))

hard = min(FAULTS, key=lambda f: sum(f in caught[v] for v in vectors))
print("hardest fault:", hard, "caught by", sum(hard in caught[v] for v in vectors), "of 32 vectors")

random.seed(3)
lengths = []
for _ in range(2000):
    left, n = set(FAULTS), 0
    while left:
        left -= caught[random.choice(vectors)]
        n += 1
    lengths.append(n)
print("random vectors until everything is caught, on average:", round(sum(lengths) / len(lengths), 1))
