// Rules that hold on every clock, whatever the sound, and counters for the situations a test should reach.
// The shadow memories remember what each place holds.
module rules (
  input logic       clk, rst, valid, go, put,
  input logic [1:0] op, op1, t,                       // 0 idle, 1 window, 2 FFT, 3 power
  input logic [3:0] s,
  input logic [4:0] top,
  input logic [8:0] column,
  input logic [9:0] j, p, q, p1, q1, base, head, at,
  input logic [31:0] sum, u0,
  input logic signed [34:0] a14r, wbr
);
  int stage [0:1023];                                 // how many stages have worked on the number in this place
  int heard [0:1023];                                 // which sample is in this place of the ring
  int count = 0, first = 0, s1 = 0, busy = 0, longest = 0, frames = 0;
  logic [8:0] next = 0;
  logic signed [34:0] y;
  assign y  = a14r + wbr;

  always @(posedge clk) if (!rst) begin
    if (valid) begin heard[head] <= count; count <= count + 1; end
    if (go) begin
      first <= count - 1024;
      a_idle: assert (op == 0 && op1 == 0) else $error("a new frame while the last one is running");
    end
    if (op == 1 && !t[0]) a_heard: assert (heard[at] == first + int'(j)) else $error("sample %0d is gone", j);
    if (op == 2 && !t[0]) a_fresh: assert (stage[t[1] ? p : q] == int'(s)) else $error("stage %0d reads too early or too late", s);
    if (op == 3 && t == 0) a_done: assert (stage[q] == 10) else $error("the power of a number that is not finished");
    if (put) begin
      a_order: assert (column == next) else $error("column %0d instead of %0d", column, next);
      next <= next + 1'b1;
      if (next == 511) frames <= frames + 1;
    end
    if (t == 3) s1 <= int'(s);                        // the stage of the slot that writes
    if (op1 == 1 && t == 3) stage[q1] <= 0;
    if (op1 == 2 && t[1]) stage[t[0] ? q1 : p1] <= s1 + 1;
    busy <= op == 0 && op1 == 0 ? 0 : busy + 1;
    if (busy > longest) longest <= busy;
  end

  int halfway = 0, largest = 0, arrive [0:3];
  logic [31:0] tops = 0;
  always @(posedge clk) if (!rst) begin
    if (op1 == 2 && t[1] && y[14:0] == 15'h4000) halfway <= halfway + 1;
    if (op1 == 2 && t[1] && $signed(sum[31:16]) > largest) largest <= $signed(sum[31:16]);
    if (op1 == 2 && t[1] && -$signed(sum[31:16]) > largest) largest <= -$signed(sum[31:16]);
    if (op1 == 3 && t == 2 && u0 != 0) tops[top] <= 1'b1;
    if (valid) arrive[op]++;
  end
  function void report(string what);
    $display("%-14s halfway %6d   largest %5d   powers 2^k from 2^28 down to 2^0: %b", what, halfway, largest, tops[28:0]);
  endfunction
  final begin
    $display("%0d frames of %0d clocks, no rule broken", frames, longest);
    $display("samples that arrived while idle %0d, window %0d, FFT %0d, power %0d", arrive[0], arrive[1], arrive[2], arrive[3]);
  end
endmodule
bind spectrum rules watch (.*);
