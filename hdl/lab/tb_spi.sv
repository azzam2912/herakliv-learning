// A model of an 8-register chip on the other end: first bit 1 = read, then 7 bits of address, then 8 bits of data.
module spi_chip (input logic sclk, mosi, cs_n, output logic miso);
  logic [7:0] regs [0:7];
  logic [15:0] got;
  int n;
  initial for (int i = 0; i < 8; i++) regs[i] = 8'h10 * i;
  always @(negedge cs_n) begin n = 0; miso = 1'b0; end
  always @(posedge sclk) if (!cs_n) begin
    got = {got[14:0], mosi}; n++;
    if (n == 16 && !got[15]) regs[got[10:8]] = got[7:0];
  end
  always @(negedge sclk) if (!cs_n && n >= 8 && n < 16) miso = regs[n == 8 ? got[2:0] : got[n-6 -: 3]][15-n];
endmodule

module tb_spi;
  logic clk = 0, rst = 1, start = 0;
  logic [15:0] tx, rx;
  logic busy, done, sclk, mosi, miso, cs_n;
  int cycles;
  spi_controller dut (.*);
  spi_chip chip (.*);
  always #5 clk = ~clk;

  task transfer(input logic [15:0] word);
    @(negedge clk); tx = word; start = 1;
    @(negedge clk); start = 0; cycles = 0;
    while (!done) begin @(negedge clk); cycles++; end
  endtask

  initial begin
    repeat (2) @(negedge clk); rst = 0;
    transfer({8'h83, 8'h00}); $display("read  reg 3       -> %h   (%0d clocks)", rx[7:0], cycles);
    transfer({8'h03, 8'hA5}); $display("write reg 3 = a5");
    transfer({8'h83, 8'h00}); $display("read  reg 3       -> %h", rx[7:0]);
    transfer({8'h87, 8'h00}); $display("read  reg 7       -> %h", rx[7:0]);
    $finish;
  end
endmodule
