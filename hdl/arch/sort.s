# Insertion sort of 64 words at address 0.
      addi x1, x0, 4          # i, in bytes
      addi x9, x0, 256
outer: lw   x2, 0(x1)          # the word to insert
      addi x3, x1, -4          # j
inner: blt  x3, x0, place
      lw   x4, 0(x3)
      bge  x2, x4, place
      sw   x4, 4(x3)
      addi x3, x3, -4
      jal  x0, inner
place: sw   x2, 4(x3)
      addi x1, x1, 4
      bne  x1, x9, outer
stop:  jal  x0, stop
