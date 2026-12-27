# int hanoi(int n, int from, int to, int spare): the number of moves. a0 to a3 are the arguments.
hanoi:  beqz a0, done          # no disks, no moves: a0 is already 0
        addi sp, sp, -32       # the frame: 32 bytes, five of the eight words used
        sw   ra, 28(sp)
        sw   s0, 24(sp)
        sw   s1, 20(sp)
        sw   s2, 16(sp)
        sw   s3, 12(sp)
        addi s0, a0, -1        # what we need after the first call goes into s registers
        mv   s1, a1
        mv   s2, a2
        mv   s3, a3
        mv   a0, s0            # hanoi(n - 1, from, spare, to)
        mv   a2, a3
        mv   a3, s2
        call hanoi
        mv   a1, s3            # hanoi(n - 1, spare, to, from)
        mv   a2, s2
        mv   a3, s1
        mv   s1, a0            # keep the first count; `from` is no longer needed
        mv   a0, s0
        call hanoi
        add  a0, a0, s1
        addi a0, a0, 1
        lw   s3, 12(sp)
        lw   s2, 16(sp)
        lw   s1, 20(sp)
        lw   s0, 24(sp)
        lw   ra, 28(sp)
        addi sp, sp, 32
done:   ret
