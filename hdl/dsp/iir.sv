// y[n] = a y[n-1] + x[n] with a = 0.9 and a multiplier that takes two clocks. Waiting for it makes a
// different filter. Look-ahead uses y[n] = a^2 y[n-2] + a x[n-1] + x[n], which is the same filter.
module iir #(parameter MODE = 0) (                    // 0: one-clock loop, 1: late by one, 2: look-ahead
  input  logic               clk, rst,
  input  logic signed [15:0] x,
  output logic signed [23:0] y                        // 4 extra bits below the last bit of x
);
  localparam signed [17:0] A = 58982, A2 = 53084;     // 0.9 and 0.81 times 2^16
  logic signed [23:0] y1, x1;
  function automatic logic signed [23:0] times(input logic signed [17:0] c, input logic signed [23:0] v);
    logic signed [41:0] p = c * v;
    return (p + 42'sd32768) >>> 16;
  endfunction
  always_ff @(posedge clk)
    if (rst) begin y <= '0; y1 <= '0; x1 <= '0; end
    else begin
      y1 <= y; x1 <= x <<< 4;
      case (MODE)
        0: y <= times(A, y) + (x <<< 4);
        1: y <= times(A, y1) + (x <<< 4);
        default: y <= times(A2, y1) + times(A, x1) + (x <<< 4);
      endcase
    end
endmodule

module tb_iir;
  logic clk = 0, rst = 1;
  logic signed [15:0] x = 0;
  logic signed [23:0] y [3];
  real ideal = 0, e, worst [3];
  int seed = 9, z;
  iir #(0) a (clk, rst, x, y[0]);
  iir #(1) b (clk, rst, x, y[1]);
  iir #(2) c (clk, rst, x, y[2]);
  always #5 clk = ~clk;
  initial begin
    for (int k = 0; k < 3; k++) worst[k] = 0;
    repeat (2) @(posedge clk); #1 rst = 0;
    for (int n = 0; n < 5000; n++) begin
      x = $random(seed) % 1000; @(posedge clk); #1;
      ideal = 0.9 * ideal + x;
      for (int k = 0; k < 3; k++) begin e = y[k] / 16.0 - ideal; if (e < 0) e = -e; if (e > worst[k]) worst[k] = e; end
    end
    $display("5000 random samples, largest error in units of x:");
    $display("  loop in one clock      %8.3f", worst[0]);
    $display("  late by one clock      %8.3f", worst[1]);
    $display("  look-ahead, two clocks %8.3f", worst[2]);
    z = 100; $write("no input, whole numbers, rounded: %0d", z);
    for (int n = 0; n < 40; n++) begin z = (z * 58982 + 32768) >>> 16; if (n % 4 == 3) $write(" %0d", z); end
    $display("");
    $finish;
  end
endmodule
