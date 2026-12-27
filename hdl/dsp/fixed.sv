// Dropping bits, four ways: cut them off, round half up, round half to even, and saturate or wrap.
module rescale #(parameter IN = 16, OUT = 10, DROP = 4, EVEN = 0, ROUND = 1, SAT = 1) (
  input  logic signed [IN-1:0]  x,
  output logic signed [OUT-1:0] y
);
  localparam signed [IN:0] TOP = (1 <<< (OUT-1)) - 1, BOTTOM = -(1 <<< (OUT-1));
  logic signed [IN:0] sum, cut;                       // one more bit, so that rounding cannot overflow
  logic tie;
  assign sum = x + (ROUND ? (1 <<< (DROP-1)) : 0);
  assign tie = x[DROP-1:0] == (1 << (DROP-1));        // exactly halfway
  always_comb begin
    cut = sum >>> DROP;
    if (EVEN && tie) cut = cut & -2;                  // halfway goes to the even neighbour
    if (SAT && cut > TOP) cut = TOP;
    if (SAT && cut < BOTTOM) cut = BOTTOM;
  end
  assign y = cut[OUT-1:0];
endmodule

module tb_fixed;
  logic signed [15:0] x;
  logic signed [9:0] cut, up, even, wrap;
  real e, sum[3], square[3];
  int n = 0;
  rescale #(.ROUND(0))         a (x, cut);
  rescale                      b (x, up);
  rescale #(.EVEN(1))          c (x, even);
  rescale #(.SAT(0))           d (x, wrap);

  task add(input int k, input logic signed [9:0] y); e = y - x / 16.0; sum[k] += e; square[k] += e * e; endtask

  initial begin
    for (int k = 0; k < 3; k++) begin sum[k] = 0; square[k] = 0; end
    for (int v = -8000; v < 8000; v++) begin x = v; #1; add(0, cut); add(1, up); add(2, even); n++; end
    $display("4 bits dropped, %0d values   mean error   rms error (in the last bit kept)", n);
    $display("cut off                    %10.5f  %10.5f", sum[0] / n, $sqrt(square[0] / n));
    $display("round, halves up           %10.5f  %10.5f", sum[1] / n, $sqrt(square[1] / n));
    $display("round, halves to even      %10.5f  %10.5f", sum[2] / n, $sqrt(square[2] / n));
    x = 16'sd9000; #1;
    $display("9000/16 = 562.5 in 10 bits: saturated %0d, wrapped %0d", up, wrap);
    $finish;
  end
endmodule
