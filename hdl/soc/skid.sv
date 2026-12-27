// A long wire cut by registers. KIND 0: one register, and ready passes straight through.
// KIND 1: one register, and ready is a register too. KIND 2: two registers (a skid buffer).
module relay #(parameter KIND = 2) (input logic clk, rst, input logic in_valid, input logic [15:0] in_data, output logic in_ready,
                                    output logic out_valid, output logic [15:0] out_data, input logic out_ready);
  logic [15:0] spare;
  logic full;
  generate
    if (KIND == 0) begin : g0 assign in_ready = !out_valid || out_ready; end
    else if (KIND == 1) begin : g1 assign in_ready = !out_valid; end
    else begin : g2 assign in_ready = !full; end
  endgenerate
  always_ff @(posedge clk)
    if (rst) begin out_valid <= 1'b0; full <= 1'b0; end
    else if (KIND < 2) begin
      if (in_valid && in_ready) begin out_valid <= 1'b1; out_data <= in_data; end
      else if (out_ready) out_valid <= 1'b0;
    end
    else if (!out_valid || out_ready) begin            // the output place is free: refill it
      out_valid <= full || in_valid; out_data <= full ? spare : in_data; full <= 1'b0;
    end
    else if (in_valid && in_ready) begin spare <= in_data; full <= 1'b1; end
endmodule

module chain #(parameter KIND = 2, parameter N = 8) (input logic clk, rst, input int stall, output int got, output int wrong);
  logic v [0:N], r [0:N];                              // handshakes between the stages
  logic go;                                            // the receiver takes something
  logic [15:0] d [0:N];
  logic [15:0] next;
  for (genvar i = 0; i < N; i++) begin : hop
    relay #(KIND) u (.clk, .rst, .in_valid(v[i]), .in_data(d[i]), .in_ready(r[i]), .out_valid(v[i+1]), .out_data(d[i+1]), .out_ready(r[i+1]));
  end
  assign d[0] = next;
  assign v[0] = !rst;
  assign r[N] = go;
  always_ff @(posedge clk)
    if (rst) begin next <= '0; go <= 1'b1; got <= 0; wrong <= 0; end
    else begin
      if (v[0] && r[0]) next <= next + 1'b1;
      go <= $urandom_range(99) >= stall;
      if (v[N] && go) begin got <= got + 1; if (d[N] != got[15:0]) wrong <= wrong + 1; end
    end
endmodule

module tb;
  logic clk = 0, rst = 1;
  int stall = 0, g0, g1, g2, w0, w1, w2;
  chain #(0) c0 (.got(g0), .wrong(w0), .*);
  chain #(1) c1 (.got(g1), .wrong(w1), .*);
  chain #(2) c2 (.got(g2), .wrong(w2), .*);
  always #1 clk = ~clk;
  initial begin
    $display("8 stages, 10000 clocks        pass-through  registered  skid buffer");
    for (int s = 0; s <= 50; s += 25) begin
      stall = s; rst = 1; repeat (3) @(negedge clk); rst = 0; repeat (10000) @(negedge clk);
      $display("receiver stalls %2d%%: received  %6d      %6d       %6d", s, g0, g1, g2);
      if (w0 + w1 + w2 != 0) $display("wrong or lost: %0d", w0 + w1 + w2);
    end
    $finish;
  end
endmodule
