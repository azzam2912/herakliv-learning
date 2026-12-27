// Three loops with their invariants written down and checked while they run.
#include <assert.h>
#include <stdint.h>
#include <stdio.h>

static uint64_t power(uint64_t base, unsigned n, int *steps) {
    uint64_t whole = 1;
    for (unsigned i = 0; i < n; i++) whole *= base;
    uint64_t done = 1, square = base;
    unsigned left = n;
    while (left) {                                 // invariant: done * square^left == base^n
        if (left & 1) { done *= square; ++*steps; }
        left >>= 1;
        if (left) { square *= square; ++*steps; }
    }
    assert(done == whole);
    return done;
}

static int first_at_least(const int *a, int n, int x, int *looks) {
    int lo = 0, hi = n;
    while (lo < hi) {                              // invariant: a[0..lo) < x and a[hi..n) >= x
        assert((lo == 0 || a[lo - 1] < x) && (hi == n || a[hi] >= x));
        int mid = lo + (hi - lo) / 2;
        ++*looks;
        if (a[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

static unsigned gcd(unsigned a, unsigned b, int *steps) {
    while (b) { unsigned r = a % b; a = b; b = r; ++*steps; }   // invariant: gcd(a, b) stays the same
    return a;
}

int main(void) {
    int steps = 0, most = 0, a[1000];
    uint64_t p = power(3, 40, &steps);
    printf("3^40 = %llu with %d multiplications instead of 39\n", (unsigned long long)p, steps);

    for (int i = 0; i < 1000; i++) a[i] = 2 * i;
    for (int x = -1; x < 2001; x++) {
        int looks = 0, at = first_at_least(a, 1000, x, &looks);
        assert(at == (x < 0 ? 0 : (x + 1) / 2));
        if (looks > most) most = looks;
    }
    printf("binary search in 1000 numbers: at most %d looks\n", most);

    int32_t lo = 1500000000, hi = 2000000000;
    printf("(lo + hi) / 2 wraps to %d, lo + (hi - lo) / 2 = %d\n", (int32_t)((uint32_t)lo + (uint32_t)hi) / 2, lo + (hi - lo) / 2);

    steps = 0;
    unsigned g = gcd(832040, 514229, &steps);
    printf("gcd(832040, 514229) = %u after %d steps\n", g, steps);
}
