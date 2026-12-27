# Walk a linked list of 64 nodes (next, value) ten times and add the values.
      addi x5, x0, 10
      addi x3, x0, 0
again: addi x1, x0, 0
walk:  lw   x2, 4(x1)
      lw   x1, 0(x1)
      add  x3, x3, x2
      bne  x1, x0, walk
      addi x5, x5, -1
      bne  x5, x0, again
      sw   x3, 0(x0)
stop:  jal  x0, stop
