// Two streams that arrive with random delays, combined in two ways. The join waits for BOTH.
// The merge takes WHOEVER is there. Both fold everything they take into one checksum.
module join2 (input logic clk, rst, input logic av, bv, input logic [31:0] a, b, output logic ar, br, output logic [31:0] y);
  assign ar = bv, br = av;                             // take both or nothing
  always_ff @(posedge clk) if (rst) y <= '0; else if (av && bv) y <= 31 * y + (a ^ (3 * b));
endmodule

module merge2 (input logic clk, rst, input logic av, bv, input logic [31:0] a, b, output logic ar, br, output logic [31:0] y);
  assign ar = 1'b1, br = !av;                          // a goes first when both are there
  always_ff @(posedge clk) if (rst) y <= '0; else if (av) y <= 31 * y + a; else if (bv) y <= 31 * y + b;
endmodule

// Sends n numbers, each after a random wait. valid, once up, stays up until it is taken.
module source #(parameter K = 3, parameter C = 7) (input logic clk, rst, ready, output logic valid, output logic [31:0] data, output int sent);
  assign data = sent * sent + C;
  always_ff @(posedge clk)
    if (rst) begin valid <= 1'b0; sent <= 0; end
    else begin
      if (valid && ready) sent <= sent + 1;
      if (!valid || ready) valid <= (sent + int'(valid && ready) < 200) && $urandom_range(K-1) == 0;
    end
endmodule

module tb;
  logic clk = 0, rst = 1;
  logic av1, bv1, ar1, br1, av2, bv2, ar2, br2;
  logic [31:0] a1, b1, a2, b2, y1, y2;
  int na1, nb1, na2, nb2;
  source #(3, 7) sa1 (.clk, .rst, .ready(ar1), .valid(av1), .data(a1), .sent(na1));
  source #(5, 1) sb1 (.clk, .rst, .ready(br1), .valid(bv1), .data(b1), .sent(nb1));
  source #(3, 7) sa2 (.clk, .rst, .ready(ar2), .valid(av2), .data(a2), .sent(na2));
  source #(5, 1) sb2 (.clk, .rst, .ready(br2), .valid(bv2), .data(b2), .sent(nb2));
  join2  j (.clk, .rst, .av(av1), .bv(bv1), .a(a1), .b(b1), .ar(ar1), .br(br1), .y(y1));
  merge2 m (.clk, .rst, .av(av2), .bv(bv2), .a(a2), .b(b2), .ar(ar2), .br(br2), .y(y2));
  always #1 clk = ~clk;

  logic [31:0] seen1 [0:999], seen2 [0:999];
  int n1 = 0, n2 = 0, old;
  initial begin
    for (int run = 0; run < 1000; run++) begin
      rst = 1; repeat (2) @(negedge clk); rst = 0;
      while (na1 < 200 || nb1 < 200 || na2 < 200 || nb2 < 200) @(negedge clk);
      old = 0; for (int i = 0; i < n1; i++) if (seen1[i] == y1) old = 1;
      if (!old) begin seen1[n1] = y1; n1++; end
      old = 0; for (int i = 0; i < n2; i++) if (seen2[i] == y2) old = 1;
      if (!old) begin seen2[n2] = y2; n2++; end
    end
    $display("1000 runs with random delays");
    $display("wait for both:          %0d different result(s)", n1);
    $display("take whoever is there:  %0d different result(s)", n2);
    $finish;
  end
endmodule
