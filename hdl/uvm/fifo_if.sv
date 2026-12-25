interface fifo_if (input logic clk);
  logic       rst;
  logic       push, pop, full, empty;
  logic [7:0] din, dout;
endinterface
