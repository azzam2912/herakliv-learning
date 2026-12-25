// Runs one small program: 1 + 2 + ... + 10, stored at address 0.
module tb_sum;
  logic clk = 0, rst = 1, we, rd_we;
  logic [31:0] pc, instr, addr, wdata, rdata, rd_data;
  logic [4:0]  rd;
  logic [31:0] rom [8], ram [64];
  int cycles = 0;
  always #5 clk = ~clk;

  cpu dut (.clk, .rst, .pc, .instr, .mem_addr(addr), .mem_wdata(wdata), .mem_we(we),
           .mem_rdata(rdata), .rd_we, .rd, .rd_data);
  assign instr = rom[pc[4:2]];
  assign rdata = ram[addr[7:2]];
  always_ff @(posedge clk) begin
    if (we) ram[addr[7:2]] <= wdata;
    if (!rst) cycles <= cycles + 1;
  end

  initial begin
    rom[0] = 32'h00000093;  //       addi x1, x0, 0     sum = 0
    rom[1] = 32'h00a00113;  //       addi x2, x0, 10    i = 10
    rom[2] = 32'h002080b3;  // loop: add  x1, x1, x2    sum += i
    rom[3] = 32'hfff10113;  //       addi x2, x2, -1    i--
    rom[4] = 32'hfe011ce3;  //       bne  x2, x0, loop
    rom[5] = 32'h00102023;  //       sw   x1, 0(x0)
    rom[6] = 32'h0000006f;  // done: jal  x0, done
    rom[7] = 32'h00000013;  //       nop
    @(negedge clk) rst = 0;
    while (pc != 24) @(negedge clk);
    $display("sum = %0d after %0d cycles", ram[0], cycles);
    $finish(0);
  end
endmodule
