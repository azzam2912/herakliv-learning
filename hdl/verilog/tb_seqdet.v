module tb_seqdet;
  reg clk = 0, rst = 1, x = 0;
  wire found;
  reg [3:0] last = 0;                   // reference model: just the last four bits
  integer i, hits = 0, errors = 0;

  seqdet dut (.clk(clk), .rst(rst), .x(x), .found(found));
  always #5 clk = ~clk;

  initial begin
    @(negedge clk) rst = 0;
    for (i = 0; i < 10000; i = i + 1) begin
      x = $random;
      last = {last[2:0], x};
      @(negedge clk);                   // after the edge, outputs are stable
      if (found !== (last == 4'b1011)) errors = errors + 1;
      if (found) hits = hits + 1;
    end
    $display("10000 bits, %0d hits, %0d errors", hits, errors);
    $finish(0);
  end
endmodule
