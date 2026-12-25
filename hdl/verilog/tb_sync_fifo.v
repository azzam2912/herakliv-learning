module tb_sync_fifo;
  reg clk = 0, rst = 1, push = 0, pop = 0;
  reg  [7:0] din = 0;
  wire [7:0] dout;
  wire full, empty;

  sync_fifo dut (.clk(clk), .rst(rst), .push(push), .pop(pop),
                 .din(din), .dout(dout), .full(full), .empty(empty));
  always #5 clk = ~clk;

  // Reference model: a plain array with a count.
  reg [7:0] model [0:3];
  integer n = 0, i, k, reads = 0, errors = 0;
  reg took, gave;

  initial begin
    @(negedge clk) rst = 0;
    for (i = 0; i < 20000; i = i + 1) begin
      push = $random; pop = $random; din = $random;
      #1;
      if (full !== (n == 4) || empty !== (n == 0)) errors = errors + 1;
      if (n > 0 && dout !== model[0]) errors = errors + 1;
      took = push && n < 4;
      gave = pop && n > 0;
      if (gave) begin
        for (k = 0; k < 3; k = k + 1) model[k] = model[k+1];
        n = n - 1; reads = reads + 1;
      end
      if (took) begin model[n] = din; n = n + 1; end
      @(negedge clk);
    end
    $display("20000 cycles, %0d words read, %0d errors", reads, errors);
    $finish(0);
  end
endmodule
