# fib(15) by plain recursion: calls, returns and a stack.
      lui  x2, 1               # stack pointer
      addi x10, x0, 15
      jal  x1, fib
      sw   x10, 0(x0)
stop:  jal  x0, stop
fib:   slti x5, x10, 2
      bne  x5, x0, leaf
      addi x2, x2, -12
      sw   x1, 0(x2)
      sw   x10, 4(x2)
      addi x10, x10, -1
      jal  x1, fib
      sw   x10, 8(x2)
      lw   x10, 4(x2)
      addi x10, x10, -2
      jal  x1, fib
      lw   x6, 8(x2)
      add  x10, x10, x6
      lw   x1, 0(x2)
      addi x2, x2, 12
leaf:  jalr x0, 0(x1)
