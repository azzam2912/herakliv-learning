module sva_demo;
  logic clk = 0, rst = 1, push = 0, pop = 0, full, empty;
  logic [7:0] din = 0, dout;
  int   level = 0, fails = 0;
  always #5 clk = ~clk;
  fifo dut (.*);

  always_ff @(posedge clk)
    if (rst) level <= 0;
    else     level <= level + int'(push && !full) - int'(pop && !empty);

  // 1. Never more words inside than there is room for.
  no_overflow: assert property (@(posedge clk) disable iff (rst) level <= 4)
    else begin
      fails++;
      if (fails == 1) $display("t=%0t no_overflow failed, level=%0d", $time, level);
    end

  // 2. full and empty exclude each other.
  not_both: assert property (@(posedge clk) disable iff (rst) !(full && empty));

  // 3. A push into an empty FIFO makes it non-empty one cycle later.
  push_shows: assert property (@(posedge clk) disable iff (rst) (push && empty) |=> !empty);

  initial begin
    @(negedge clk) rst = 0;
    // The test most people write first: fill it once and look.
    push = 1;
    repeat (6) @(negedge clk);
    $display("filled once: full=%b, no_overflow failures: %0d", full, fails);

    repeat (2000) begin
      push = $urandom_range(9) < 7;     // push more often than pop
      pop  = $urandom_range(9) < 3;
      @(negedge clk);
    end
    $display("2000 random cycles, no_overflow failures: %0d", fails);
    $finish(0);
  end
endmodule
