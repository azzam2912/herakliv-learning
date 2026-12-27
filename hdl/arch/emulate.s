# The sum of i * i for i = 1..20 with mul, an instruction this processor does not have.
# Each mul traps, and the handler computes it: the program never notices.
      addi x31, x0, handler
      csrrw x0, mtvec, x31
      addi x9, x0, 20
      addi x4, x0, 0
      addi x5, x0, 5           # these three must survive
      addi x6, x0, 6
      addi x7, x0, 7
loop:  mul  x3, x9, x9
      add  x4, x4, x3
      addi x9, x9, -1
      bne  x9, x0, loop
      sw   x4, 0(x0)
stop:  jal  x0, stop
handler: sw x5, 1024(x0)       # borrow registers, but give them back
      sw   x6, 1028(x0)
      sw   x7, 1032(x0)
      sw   x9, 1036(x0)
      addi x5, x9, 0           # here every mul is x3 = x9 * x9
      addi x3, x0, 0
step:  andi x6, x5, 1
      beq  x6, x0, even
      add  x3, x3, x9
even:  slli x9, x9, 1
      srli x5, x5, 1
      bne  x5, x0, step
      csrrw x7, mepc, x0       # return after the mul
      addi x7, x7, 4
      csrrw x0, mepc, x7
      lw   x5, 1024(x0)
      lw   x6, 1028(x0)
      lw   x7, 1032(x0)
      lw   x9, 1036(x0)
      mret
