// Pointers: steps are measured in elements, arrays lose their size on the way into a function.
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

enum { ROWS = 512, COLS = 512, LINE = 64 };
static int32_t m[ROWS][COLS];

static size_t inside(int a[10]) { return sizeof(a) == sizeof(int *); }

static void reverse(char *s, char *end) {          // the half-open range [s, end)
    while (s < end && s < --end) { char c = *s; *s++ = *end; *end = c; }
}

static void reverse_words(char *s) {               // reverse everything, then each word again
    reverse(s, s + strlen(s));
    for (char *w = s; *w; ) {
        char *e = w;
        while (*e && *e != ' ') e++;
        reverse(w, e);
        w = *e ? e + 1 : e;
    }
}

/** How often a walk through m moves to another cache line. */
static int line_changes(int by_column) {
    int changes = 0;
    uintptr_t last = 0;
    for (int i = 0; i < ROWS; i++)
        for (int j = 0; j < COLS; j++) {
            size_t offset = (char *)(by_column ? &m[j][i] : &m[i][j]) - (char *)m;
            changes += offset / LINE + 1 != last;
            last = offset / LINE + 1;
        }
    return changes;
}

int main(void) {
    int a[10];
    double d[10];
    printf("one step: int %td bytes, double %td bytes, int[%d] %td bytes\n",
           (char *)(a + 1) - (char *)a, (char *)(d + 1) - (char *)d, COLS, (char *)(m + 1) - (char *)m);
    printf("sizeof(a) = %zu here; inside a function it is the size of a pointer: %s\n", sizeof(a), inside(a) ? "yes" : "no");
    printf("&a[7] - &a[2] = %td, 3[a] is a[3]: %s\n", &a[7] - &a[2], &3 [a] == a + 3 ? "yes" : "no");
    printf("m[3][5] is %td ints after m[0][0]\n", &m[3][5] - &m[0][0]);

    char text[] = "pointers are just numbers";
    reverse_words(text);
    printf("%s\n", text);
    printf("cache line changes: by rows %d, by columns %d\n", line_changes(0), line_changes(1));
}
