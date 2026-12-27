// The whole instrument: a second-order sigma-delta microphone hears two tones, and the picture is read
// from the VGA pins and printed small, 8 columns and 24 lines per character.
module tb_analyser;
  logic clk = 0, rst = 1, pdm = 0, mic, hsync, vsync, show, bar, line;
  real a1 = 0, a2 = 0, u, t = 0;
  int x = 0, y = -1, frames = 0, lit [0:79][0:19];
  logic show1 = 0;
  string row;
  always #20 clk = ~clk;
  analyser dut (.*);

  always @(posedge mic) begin                         // the microphone
    t = t + 320.0e-9;
    u = 0.5 * $sin(6.283185307179586 * 3000.0 * t) + 0.005 * $sin(6.283185307179586 * 10000.0 * t);
    a1 = a1 + u - (pdm ? 1.0 : -1.0) * 1.0;
    a2 = a2 + a1 - (pdm ? 2.0 : -2.0) * 1.0;
    pdm <= a2 >= 0;
  end

  always @(posedge clk) begin                         // the monitor
    show1 <= show;
    if (!vsync) begin y = -1; end
    if (show && !show1) begin x = 0; y = y + 1; end
    if (show && frames == 3) begin if (bar) lit[x / 8][y / 24]++; end
    if (show) x = x + 1;
  end
  always @(negedge vsync) begin
    frames = frames + 1;
    if (frames == 4) begin
      for (int r = 0; r < 20; r++) begin
        row = "";
        for (int c = 8; c < 72; c++) row = {row, lit[c][r] >= 96 ? "#" : lit[c][r] >= 24 ? ":" : " "};
        $display("|%s|", row);
      end
      $display(" 0 kHz                                                  24.4 kHz");
      $finish(0);
    end
  end
  initial begin
    for (int c = 0; c < 80; c++) for (int r = 0; r < 20; r++) lit[c][r] = 0;
    repeat (4) @(posedge clk); rst <= 0;
  end
endmodule
