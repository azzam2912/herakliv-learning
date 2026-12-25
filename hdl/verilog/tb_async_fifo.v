`timescale 1ns/1ps
module tb_async_fifo;
  reg wclk = 0, rclk = 0, rst = 1, push = 0, pop = 0;
  reg [7:0] din = 0, expected = 0;
  wire [7:0] dout;
  wire full, empty;
  integer got = 0, errors = 0;

  async_fifo dut (.wclk(wclk), .wrst(rst), .push(push), .din(din), .full(full),
                  .rclk(rclk), .rrst(rst), .pop(pop), .dout(dout), .empty(empty));

  always #3.5 wclk = ~wclk;             // about 143 MHz
  always #5.3 rclk = ~rclk;             // about  94 MHz, no fixed relation
  initial #50 rst = 0;

  reg full_seen;                        // was it full at the last write edge?
  always @(posedge wclk) full_seen <= full;

  always @(negedge wclk) if (!rst) begin   // writer: 0, 1, 2, ...
    if (push && !full_seen) din = din + 1;
    push = $random;
  end

  always @(posedge rclk) if (!rst && pop && !empty) begin
    if (dout !== expected) errors = errors + 1;
    expected = expected + 1;
    got = got + 1;
    if (got == 50000) begin
      $display("%0d words across, %0d errors", got, errors);
      $finish(0);
    end
  end
  always @(negedge rclk) pop = $random;
endmodule
