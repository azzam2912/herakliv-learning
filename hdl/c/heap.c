// A small malloc: every block starts with a header holding its size, and free blocks are merged.
#include <stdint.h>
#include <stdio.h>

enum { HEAP = 1024, HEAD = 8 };
struct block { uint32_t size, used; };             // size includes the header
static _Alignas(8) uint8_t heap[HEAP];

static struct block *after(struct block *b) { return (struct block *)((uint8_t *)b + b->size); }
static int valid(struct block *b) { return (uint8_t *)b < heap + HEAP; }

static void *get(uint32_t bytes) {
    uint32_t need = HEAD + (bytes + 7) / 8 * 8;
    for (struct block *b = (struct block *)heap; valid(b); b = after(b)) {
        while (!b->used && valid(after(b)) && !after(b)->used) b->size += after(b)->size;   // merge on the way
        if (b->used || b->size < need) continue;
        if (b->size >= need + 2 * HEAD) {                                                   // split off the rest
            uint32_t rest = b->size - need;
            b->size = need;
            *after(b) = (struct block){rest, 0};
        }
        b->used = 1;
        return b + 1;
    }
    return NULL;
}

static void put(void *p) { if (p) ((struct block *)p - 1)->used = 0; }

static void show(const char *what) {
    uint32_t total = 0, largest = 0;
    printf("%-22s", what);
    for (struct block *b = (struct block *)heap; valid(b); b = after(b)) {
        printf(" %s%u", b->used ? "" : "-", b->size);
        if (!b->used) { total += b->size; if (b->size > largest) largest = b->size; }
    }
    printf("   free %u, largest %u\n", total, largest);
}

int main(void) {
    *(struct block *)heap = (struct block){HEAP, 0};
    void *p[8];
    for (int i = 0; i < 8; i++) p[i] = get(100);
    show("eight times 100");
    for (int i = 0; i < 8; i += 2) put(p[i]);
    show("every second one freed");
    printf("get(300) %s, get(20) %s\n", get(300) ? "works" : "fails", (p[0] = get(20)) ? "works" : "fails");
    show("after that");
    for (int i = 0; i < 8; i++) if (i % 2 || !i) put(p[i]);
    printf("get(1000) %s\n", (p[0] = get(1000)) ? "works" : "fails");
    show("all freed, then 1000");
}
