// Multiplies W-bit numbers with one adder, one step per clock. STEP = 1: one bit per step. STEP = 2: two bits (Booth).
module mul #(parameter W = 32, STEP = 1) (input logic clk, start, input logic signed [W-1:0] a, b, output logic busy, output logic signed [2*W-1:0] p);
  logic signed [W:0]   m;                                     // the number that is added
  logic signed [W+1:0] high, sum;                             // the running sum, with room for its sign
  logic [W-1:0]        low;                                   // bits of b still to do, replaced by finished bits
  logic                seen;                                  // the bit of b just below
  logic [$clog2(W):0]  left;
  wire [2:0]           look = {low[1:0], seen};
  wire [1:0]           pair = {low[0], seen};
  always_comb
    if (STEP == 1)
      case (pair)                                             // a run of ones starts, or ends
        2'b10:   sum = high - m;
        2'b01:   sum = high + m;
        default: sum = high;
      endcase
    else
      case (look)
        3'b001, 3'b010: sum = high + m;
        3'b011:         sum = high + 2 * m;
        3'b100:         sum = high - 2 * m;
        3'b101, 3'b110: sum = high - m;
        default:        sum = high;
      endcase
  assign busy = left != 0;
  assign p = {high[W-1:0], low};
  always_ff @(posedge clk)
    if (start) begin m <= a; high <= '0; low <= b; seen <= 1'b0; left <= ($clog2(W)+1)'(W / STEP); end
    else if (busy) begin
      high <= sum >>> STEP;
      low  <= {sum[STEP-1:0], low[W-1:STEP]};
      seen <= low[STEP-1];
      left <= left - 1'b1;
    end
endmodule

module check #(parameter W = 6, STEP = 1) (input logic clk);
  logic start = 0, busy;
  logic signed [W-1:0] a, b;
  logic signed [2*W-1:0] p, want;
  int wrong = 0, runs = 0, clocks = 0;
  mul #(W, STEP) dut (.*);
  task automatic one(input logic signed [W-1:0] x, y);
    a = x; b = y; start = 1; @(negedge clk) start = 0;
    while (busy) begin clocks++; @(negedge clk); end
    want = x * y; runs++;
    if (p !== want) wrong++;
  endtask
  task automatic all();
    if (W <= 8) for (int i = 0; i < 2 ** (2 * W); i++) one(W'(i), W'(i >> W));      // every pair
    else for (int i = 0; i < 20000; i++) one(W'($urandom), W'($urandom));
    $display("%2d bits, %0d per step: %5d products, %0d wrong, %0d clocks each", W, STEP, runs, wrong, clocks / runs);
  endtask
endmodule

module tb_mul;
  logic clk = 0;
  always #1 clk = ~clk;
  check #(4, 1) c0 (.clk);
  check #(6, 1) c1 (.clk);
  check #(6, 2) c2 (.clk);
  check #(8, 2) c3 (.clk);
  check #(32, 1) c4 (.clk);
  check #(32, 2) c5 (.clk);
  initial begin c0.all(); c1.all(); c2.all(); c3.all(); c4.all(); c5.all(); $finish; end
endmodule
