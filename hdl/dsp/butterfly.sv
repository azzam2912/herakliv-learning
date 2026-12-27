// A complex product with three multipliers instead of four, all bits kept.
module cmul (input logic signed [15:0] br, bi, wr, wi, output logic signed [35:0] pr, pi);
  logic signed [35:0] k1, k2, k3;
  assign k1 = wr * (br + bi);
  assign k2 = br * (wi - wr);
  assign k3 = bi * (wr + wi);
  assign pr = k1 - k3;                                // wr br - wi bi
  assign pi = k1 + k2;                                // wr bi + wi br
endmodule

// v / 2^DROP, rounded, and exactly halfway to the even neighbour. With BUG the bits are simply cut off.
module narrow #(parameter DROP = 15) (input logic signed [35:0] v, output logic signed [15:0] y);
`ifdef BUG
  assign y = v >>> DROP;
`else
  logic signed [35:0] near;
  logic tie;
  assign near = (v + (36'sd1 <<< (DROP-1))) >>> DROP;
  assign tie = v[DROP-1:0] == 1 << (DROP-1);
  assign y = {near[15:1], near[0] & ~tie};
`endif
endmodule

// (a, b) -> ((a + w b) / 2, (a - w b) / 2). Halving keeps the results in 16 bits.
// w is a number of size 1 stored with 14 bits behind the point.
module butterfly (
  input  logic signed [15:0] ar, ai, br, bi, wr, wi,
  output logic signed [15:0] sr, si, dr, di
);
  logic signed [35:0] pr, pi, ur, ui;
  cmul m (br, bi, wr, wi, pr, pi);
  assign ur = ar * 36'sd16384;
  assign ui = ai * 36'sd16384;
  narrow n0 (ur + pr, sr);
  narrow n1 (ui + pi, si);
  narrow n2 (ur - pr, dr);
  narrow n3 (ui - pi, di);
endmodule
