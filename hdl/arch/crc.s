# CRC-32 of 64 words, one bit at a time: every branch follows a random bit.
      lui  x7, 0xedb88
      addi x7, x7, 0x320
      addi x1, x0, -1
      addi x9, x0, 256
      addi x3, x0, 0
word:  lw   x2, 0(x3)
      xor  x1, x1, x2
      addi x4, x0, 32
bit:   andi x5, x1, 1
      srli x1, x1, 1
      beq  x5, x0, skip
      xor  x1, x1, x7
skip:  addi x4, x4, -1
      bne  x4, x0, bit
      addi x3, x3, 4
      bne  x3, x9, word
      xori x1, x1, -1
      sw   x1, 0(x0)
stop:  jal  x0, stop
