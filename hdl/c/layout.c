// Structs in memory: padding, and a linked list changed through a pointer to a pointer.
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

struct careless { uint8_t kind; uint64_t time; uint8_t level; uint32_t value; uint16_t port; };
struct sorted   { uint64_t time; uint32_t value; uint16_t port; uint8_t kind; uint8_t level; };

struct node { int value; struct node *next; };

static void insert(struct node **at, struct node *n) {   // keeps the list sorted; no special case for the front
    while (*at && (*at)->value < n->value) at = &(*at)->next;
    n->next = *at;
    *at = n;
}

static void drop(struct node **at, int value) {
    while (*at)
        if ((*at)->value == value) *at = (*at)->next;
        else at = &(*at)->next;
}

static void show(const char *what, const struct node *n) {
    printf("%-14s", what);
    for (; n; n = n->next) printf(" %d", n->value);
    printf("\n");
}

#define PLACE(s, f) printf(" %s@%zu", #f, offsetof(struct s, f))

int main(void) {
    printf("careless: "); PLACE(careless, kind); PLACE(careless, time); PLACE(careless, level); PLACE(careless, value); PLACE(careless, port);
    printf(", size %zu, align %zu\n", sizeof(struct careless), _Alignof(struct careless));
    printf("sorted:   "); PLACE(sorted, time); PLACE(sorted, value); PLACE(sorted, port); PLACE(sorted, kind); PLACE(sorted, level);
    printf(", size %zu, align %zu\n", sizeof(struct sorted), _Alignof(struct sorted));

    struct node pool[6], *head = NULL;
    int values[6] = {5, 2, 9, 2, 7, 1};
    for (int i = 0; i < 6; i++) { pool[i].value = values[i]; insert(&head, &pool[i]); }
    show("inserted:", head);
    drop(&head, 2);
    drop(&head, 1);
    show("without 2, 1:", head);
}
