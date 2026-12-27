// Numbers as bits: what wraps, what is undefined, and tricks that need no loop.
#include <limits.h>
#include <stdint.h>
#include <stdio.h>

static uint32_t ones(uint32_t x) {                 // add neighbours: pairs, nibbles, bytes, then all four bytes at once
    x = x - ((x >> 1) & 0x55555555);
    x = (x & 0x33333333) + ((x >> 2) & 0x33333333);
    return (((x + (x >> 4)) & 0x0F0F0F0F) * 0x01010101) >> 24;
}

static int overflows(int32_t a, int32_t b) {       // both signs differ from the sign of the sum
    uint32_t s = (uint32_t)a + (uint32_t)b;
    return ((a ^ s) & (b ^ s)) >> 31;
}

static uint8_t middle(uint8_t a, uint8_t b) { return (a & b) + ((a ^ b) >> 1); }

int main(void) {
    int8_t low = -128;
    printf("int8_t:  -(-128) stored again is %d\n", (int8_t)-low);
    printf("int32_t: INT_MAX + 1 by way of unsigned is %d\n", (int32_t)((uint32_t)INT_MAX + 1));
    printf("-1 < 1  is %d, but  -1 < 1u  is %d\n", -1 < 1, -1 < 1u);
    printf("-7 / 2 = %d, -7 >> 1 = %d, -7 %% 2 = %d\n", -7 / 2, -7 >> 1, -7 % 2);

    uint32_t x = 0x00B40068;
    printf("x = %08X, x & -x = %X, x & (x - 1) = %08X, ones = %u\n", x, x & -x, x & (x - 1), ones(x));

    int wrong = 0;
    for (int a = -128; a < 128; a++)
        for (int b = -128; b < 128; b++) {
            wrong += overflows(a * (1 << 24), b * (1 << 24)) != (a + b < -128 || a + b > 127);
            wrong += middle(a + 128, b + 128) != (a + b + 256) / 2;
        }
    printf("overflow test and middle, all %d pairs of bytes: %d wrong\n", 256 * 256, wrong);
}
