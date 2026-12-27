module tb_fft_pipeline;
  logic clk = 0, rst = 1, valid = 0, ready;
  logic signed [15:0] xr, xi, yr, yi;
  real sr [0:1599], si [0:1599];
  real er, ei, noise = 0, power = 0, c, s;
  int seed = 3, clocks = 0, first = 0, got = 0, k, f;
  fft_pipeline dut (.*);
  always #5 clk = ~clk;
  always @(posedge clk) if (!rst) clocks++;
  always @(negedge clk) if (ready && got < 1280) begin
    if (got == 0) first = clocks;
    f = got / 64; k = 0; for (int b = 0; b < 6; b++) if ((got >> b) & 1) k += 32 >> b;   // bit-reversed
    er = 0; ei = 0;
    for (int n = 0; n < 64; n++) begin
      c = $cos(6.283185307179586 * ((n * k) % 64) / 64); s = -$sin(6.283185307179586 * ((n * k) % 64) / 64);
      er += (sr[64*f+n] * c - si[64*f+n] * s) / 64; ei += (sr[64*f+n] * s + si[64*f+n] * c) / 64;
    end
    noise += (yr - er) ** 2 + (yi - ei) ** 2; power += er ** 2 + ei ** 2;
    got++;
  end
  initial begin
    repeat (2) @(posedge clk); #1 rst = 0; valid = 1;
    for (int n = 0; got < 1280; n++) begin
      xr = $random(seed) % 20000; xi = $random(seed) % 20000; if (n < 1600) begin sr[n] = xr; si[n] = xi; end
      @(posedge clk); #1;
    end
    $display("20 transforms back to back: first result after %0d clocks, then one per clock", first);
    $display("delay lines hold %0d numbers", 32 + 16 + 8 + 4 + 2 + 1);
    $display("signal to rounding noise: %4.1f dB", 10 * $log10(power / noise));
    $finish;
  end
endmodule
