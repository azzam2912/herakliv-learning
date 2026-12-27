// Six kinds of sound at the real rate, 512 clocks per sample, for the rules and the counters.
module tb_rules;
  logic clk = 0, rst = 1, valid = 0, put;
  logic signed [15:0] x = 0;
  logic [8:0] column;
  logic [7:0] height;
  int n = 0;
  always #20 clk = ~clk;
  spectrum dut (.*);
  task play(int kind, string what);                   // three frames of it
    repeat (1536) begin
      @(posedge clk); valid <= 1; n <= n + 1;
      case (kind)
        0: x <= 16'($urandom_range(6)) - 16'sd3;
        1: x <= 16'($urandom);
        2: x <= 16'($rtoi(32767.0 * $sin(6.283185307179586 * 100.0 * n / 1024.0)));
        3: x <= -16'sd32768;
        4: x <= 16'($urandom_range(300)) - 16'sd150;
        default: x <= 16'($rtoi(26000.0 + 6000.0 * $sin(6.283185307179586 * 200.0 * n / 1024.0)));
      endcase
      @(posedge clk); valid <= 0;
      repeat (510) @(posedge clk);
    end
    repeat (27000) @(posedge clk);
    dut.watch.report(what);
  endtask
  initial begin
    repeat (4) @(posedge clk); rst <= 0;
    play(0, "whisper"); play(1, "+ loud noise"); play(2, "+ loud tone"); play(3, "+ constant");
    play(4, "+ quiet noise"); play(5, "+ both");
    $finish(0);
  end
endmodule
