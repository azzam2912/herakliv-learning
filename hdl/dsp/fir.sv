// The same 16-tap filter three times: one multiplier and 16 clocks, sixteen multipliers in
// transposed form, and eight multipliers that use the symmetry h[k] = h[15-k].
package taps;
  localparam int N = 16;
  function automatic logic signed [9:0] h(input int k);
    case (k < 8 ? k : 15 - k)
      0: h = -3; 1: h = -9; 2: h = -11; 3: h = 4; 4: h = 45; 5: h = 105; 6: h = 164; default: h = 201;
    endcase
  endfunction
endpackage

module fir_serial import taps::*; (input logic clk, rst, start, input logic signed [11:0] x, output logic done, output logic signed [25:0] y);
  logic signed [11:0] past [0:N-1];
  logic [4:0] k;
  logic signed [25:0] acc;
  always_ff @(posedge clk) begin
    done <= 1'b0;
    if (rst) begin k <= N; for (int i = 0; i < N; i++) past[i] <= '0; end
    else if (start) begin past[0] <= x; for (int i = 1; i < N; i++) past[i] <= past[i-1]; k <= '0; acc <= '0; end
    else if (k < N) begin
      acc <= acc + past[k] * h(k);                     // the only multiplier
      k <= k + 1'b1;
      if (k == N-1) begin done <= 1'b1; y <= acc + past[k] * h(k); end
    end
  end
endmodule

module fir_transposed import taps::*; (input logic clk, rst, en, input logic signed [11:0] x, output logic signed [25:0] y);
  logic signed [25:0] z [0:N];                         // partial sums walk towards the output
  always_ff @(posedge clk)
    if (rst) for (int i = 0; i <= N; i++) z[i] <= '0;
    else if (en) for (int i = 0; i < N; i++) z[i] <= z[i+1] + x * h(i);
  assign y = z[0];
endmodule

module fir_symmetric import taps::*; (input logic clk, rst, en, input logic signed [11:0] x, output logic signed [25:0] y);
  logic signed [11:0] past [0:N-2];
  logic signed [25:0] sum;
  always_comb begin
    sum = (x + past[N-2]) * h(0);                      // add the pair first, multiply once
    for (int i = 1; i < N/2; i++) sum += (past[i-1] + past[N-2-i]) * h(i);
  end
  always_ff @(posedge clk)
    if (rst) begin y <= '0; for (int i = 0; i < N-1; i++) past[i] <= '0; end
    else if (en) begin y <= sum; past[0] <= x; for (int i = 1; i < N-1; i++) past[i] <= past[i-1]; end
endmodule

module tb_fir;
  import taps::*;
  logic clk = 0, rst = 1, start = 0, done;
  logic signed [11:0] x;
  logic signed [25:0] a, b, c;
  int seen [0:4095];
  int want, wrong = 0, clocks = 0, seed = 5;
  fir_serial     u (clk, rst, start, x, done, a);
  fir_transposed v (clk, rst, start, x, b);
  fir_symmetric  w (clk, rst, start, x, c);
  always #5 clk = ~clk;
  always @(posedge clk) clocks++;
  initial begin
    repeat (2) @(posedge clk); #1 rst = 0; clocks = 0;
    for (int n = 0; n < 2000; n++) begin
      x = $random(seed); seen[n] = x; start = 1; @(posedge clk); #1 start = 0;
      wait (done); #1;
      want = 0; for (int k = 0; k < N && k <= n; k++) want += seen[n-k] * h(k);
      if (a !== want || b !== want || c !== want) wrong++;
    end
    $display("2000 samples, %0d wrong", wrong);
    $display("serial:     1 multiplier,  %0d clocks per sample", clocks / 2000);
    $display("transposed: 16 multipliers, 1 clock per sample");
    $display("symmetric:  8 multipliers, 1 clock per sample");
    $finish;
  end
endmodule
