// Plays the samples of a file into the engine and writes down every column and the numbers behind it.
module tb_spectrum;
  logic clk = 0, rst = 1, valid = 0, put;
  logic signed [15:0] x = 0, samples [0:65535];
  logic [8:0] column;
  logic [7:0] height;
  int n, f, start, clocks = 0;
  string in, out;
  always #20 clk = ~clk;
  always_ff @(posedge clk) clocks <= clocks + 1;
  spectrum dut (.*);
  always @(posedge clk) if (put) $fdisplay(f, "%0d %0d", column, height);
`ifndef GATES
  always @(posedge clk) if (dut.op1 == dut.POWER && dut.t == 0) $fdisplay(f, "X %0d %0d", dut.br, dut.bi);
`endif
  initial begin
    if (!$value$plusargs("in=%s", in) || !$value$plusargs("out=%s", out) || !$value$plusargs("n=%d", n)) $finish;
    $readmemh(in, samples); f = $fopen(out, "w");
    repeat (4) @(posedge clk); rst <= 0;
    for (int i = 0; i < n; i++) begin
      @(posedge clk) begin valid <= 1; x <= samples[i]; end
      @(posedge clk) valid <= 0;
      repeat (62) @(posedge clk);                     // faster than the microphone: 64 clocks instead of 512
    end
    repeat (30000) @(posedge clk);
    $fclose(f); $finish;
  end
endmodule
