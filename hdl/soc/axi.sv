// Reads over an AXI-like bus. The memory answers 20 clocks after a request, in bursts of 4 words.
// How much of the bus is used depends on how many requests the master keeps under way.
module slow_memory #(parameter DELAY = 20, parameter BEATS = 4) (input logic clk, rst, input logic arvalid, output logic arready, output logic rvalid, rlast, input logic rready);
  logic [DELAY-1:0] pipe;                              // requests on their way
  int waiting, beat;
  assign arready = 1'b1, rvalid = waiting != 0, rlast = beat == BEATS - 1;
  always_ff @(posedge clk)
    if (rst) begin pipe <= '0; waiting <= 0; beat <= 0; end
    else begin
      pipe <= {pipe[DELAY-2:0], arvalid && arready};
      waiting <= waiting + int'(pipe[DELAY-1]) - int'(rvalid && rready && rlast);
      if (rvalid && rready) beat <= rlast ? 0 : beat + 1;
    end
endmodule

module reader #(parameter MOST = 1) (input logic clk, rst, output int words);
  logic arvalid, arready, rvalid, rlast;
  int under_way;
  assign arvalid = under_way < MOST;
  slow_memory mem (.clk, .rst, .arvalid, .arready, .rvalid, .rlast, .rready(1'b1));
  always_ff @(posedge clk)
    if (rst) begin under_way <= 0; words <= 0; end
    else begin under_way <= under_way + int'(arvalid && arready) - int'(rvalid && rlast); words <= words + int'(rvalid); end
endmodule

// Writes: this slave takes the address only once it also sees data, which the standard allows.
// A master must not wait for awready before raising wvalid. POLITE = 1 breaks that rule.
module writer #(parameter POLITE = 0) (input logic clk, rst, output int done);
  logic awvalid, wvalid, awready, wready, aw_taken;
  assign awready = awvalid && wvalid, wready = awready || aw_taken;
  assign awvalid = !aw_taken && !rst;
  assign wvalid = !rst && (POLITE ? aw_taken : 1'b1);
  always_ff @(posedge clk)
    if (rst) begin aw_taken <= 1'b0; done <= 0; end
    else if (wvalid && wready) begin aw_taken <= 1'b0; done <= done + 1; end
    else if (awvalid && awready) aw_taken <= 1'b1;
endmodule

module tb;
  logic clk = 0, rst = 1;
  int words [0:5], good, stuck;
  for (genvar i = 0; i < 6; i++) begin : m
    int n;
    reader #(i < 4 ? i + 1 : 2 * i - 2) u (.clk, .rst, .words(n));   // 1, 2, 3, 4, 6, 8
    assign words[i] = n;
  end
  writer #(0) legal (.clk, .rst, .done(good));
  writer #(1) waits (.clk, .rst, .done(stuck));
  always #1 clk = ~clk;
  initial begin
    repeat (3) @(negedge clk); rst = 0; repeat (24000) @(negedge clk);
    $display("requests under way  bus in use");
    for (int i = 0; i < 6; i++) $display("%10d          %5.1f%%", i < 4 ? i + 1 : 2 * i - 2, words[i] / 240.0);
    $display("writes in 24000 clocks: legal master %0d, master that waits for awready %0d", good, stuck);
    $finish;
  end
endmodule
