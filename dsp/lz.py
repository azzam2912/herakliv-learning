"""LZ78 against the entropy rate: a two-state Markov source, a fair coin, and a real file. Pure Python."""
from math import ceil, log2
from pathlib import Path
from random import Random


def entropy(p):
    return -sum(q * log2(q) for q in (p, 1 - p) if q > 0)


def phrases(text):
    """Cut the text into phrases, each one a known phrase plus one new symbol."""
    known, current, count = {""}, "", 0
    for symbol in text:
        current += symbol
        if current not in known:
            known.add(current)
            count += 1
            current = ""
    return count + (current != "")


def cost(text, bits):
    """Bits sent: for phrase k, the index of an earlier phrase and the new symbol."""
    return sum(ceil(log2(k)) + bits for k in range(1, phrases(text) + 1))


def markov(n, stay0, stay1, rng):
    state, out = 0, []
    for _ in range(n):
        out.append(str(state))
        if rng.random() > (stay0, stay1)[state]:
            state = 1 - state
    return "".join(out)


rng = Random(7)
share1 = (1 - 0.95) / ((1 - 0.95) + (1 - 0.80))         # stationary probability of state 1
rate = (1 - share1) * entropy(0.95) + share1 * entropy(0.80)
print(f"share of ones {share1:.2f}, entropy without memory {entropy(share1):.3f}, entropy rate {rate:.3f}")
print("       n   phrases   Markov   coin   (bits per symbol)")
for n in (1000, 10000, 100000, 1000000):
    text = markov(n, 0.95, 0.80, rng)
    coin = markov(n, 0.5, 0.5, rng)
    print(f"{n:8d} {phrases(text):9d} {cost(text, 1) / n:8.3f} {cost(coin, 1) / n:6.3f}")
source = Path(__file__).with_name("fft.py").read_text(encoding="utf-8")
print(f"fft.py: {len(source)} characters of 8 bits, LZ78 {cost(source, 8) / len(source):.2f} bits per character")
