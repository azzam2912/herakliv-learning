// Small functions for looking at what a compiler makes of them. No libraries, so they run on the bare machine in riscv.py.
int sum(const int *a, int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += a[i];
    return s;
}

int largest(const int *a, int n) {
    int best = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > best) best = a[i];
    return best;
}

int length(const char *s) {
    const char *p = s;
    while (*p) p++;
    return p - s;
}

int times10(int x) { return x * 10; }

unsigned tenth(unsigned x) { return x / 10; }

int triangle(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) s += i;
    return s;
}

void add_all(int *a, const int *k, int n) {
    for (int i = 0; i < n; i++) a[i] += *k;
}

void add_all_restrict(int *restrict a, const int *restrict k, int n) {
    for (int i = 0; i < n; i++) a[i] += *k;
}
