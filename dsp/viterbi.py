"""The (7, 5) convolutional code with a Viterbi decoder, hard and soft decisions, over a noisy channel. Pure Python."""
from math import erfc, sqrt
from random import Random

# State = the two previous bits (newest first). TABLE[state][bit] = (next state, the two coded bits).
TABLE = [[((bit << 1) | (state >> 1), (bit ^ (state >> 1) ^ (state & 1), bit ^ (state & 1)))
          for bit in (0, 1)] for state in range(4)]


def encode(bits):
    state, out = 0, []
    for bit in bits + [0, 0]:                      # two zeros bring the encoder back to state 0
        state, pair = TABLE[state][bit]
        out += pair
    return out


def decode(received):
    """received: one number per coded bit, +1 for a clean 0 and -1 for a clean 1. Largest correlation wins."""
    best = [0.0, -1e9, -1e9, -1e9]
    history = []
    for k in range(0, len(received), 2):
        a, b = received[k], received[k + 1]
        new, came = [-1e18] * 4, [None] * 4
        for state in range(4):
            for bit in (0, 1):
                after, (c, d) = TABLE[state][bit]
                score = best[state] + (-a if c else a) + (-b if d else b)
                if score > new[after]:
                    new[after], came[after] = score, (state, bit)
        best = new
        history.append(came)
    state, bits = 0, []
    for came in reversed(history):                 # walk back from state 0
        state, bit = came[state]
        bits.append(bit)
    return bits[::-1][:-2]


message = [1, 0, 1, 1, 0]
sent = encode(message)
print("message ", "".join(map(str, message)))
print("coded   ", "".join(map(str, sent)))
wrong = sent[:]
wrong[2] ^= 1
wrong[7] ^= 1
print("received", "".join(map(str, wrong)), "(bits 3 and 8 flipped)")
print("decoded ", "".join(map(str, decode([1 - 2 * b for b in wrong]))))

rng = Random(5)
print()
print("Eb/N0    uncoded   hard      soft")
for db in (2, 3, 4, 5):
    ratio = 10 ** (db / 10)
    sigma = sqrt(1 / ratio)                        # rate 1/2: each coded bit carries half of Eb
    count, hard, soft = 0, 0, 0
    for _ in range(60):
        bits = [rng.getrandbits(1) for _ in range(500)]
        noisy = [1 - 2 * b + rng.gauss(0, sigma) for b in encode(bits)]
        hard += sum(x != y for x, y in zip(bits, decode([1 if r > 0 else -1 for r in noisy])))
        soft += sum(x != y for x, y in zip(bits, decode(noisy)))
        count += len(bits)
    print(f"{db} dB     {erfc(sqrt(ratio)) / 2:.5f}   {hard / count:.5f}   {soft / count:.5f}")
print(f"({count} bits per row)")
