module tb_fft_memory;
  logic clk = 0, rst = 1, load = 0, start = 0, busy;
  logic [5:0] addr;
  logic signed [15:0] xr, xi, yr, yi;
  real sr [0:63], si [0:63];
  real er, ei, noise = 0, power = 0, c, s;
  int seed = 3, clocks = 0, same = 0;
  fft_memory dut (.*);
  always #5 clk = ~clk;
  always @(negedge clk) if (busy) begin clocks++; if (^dut.p === ^dut.q) same++; end
  initial begin
    repeat (2) @(posedge clk); #1 rst = 0;
    for (int frame = 0; frame < 20; frame++) begin
      for (int n = 0; n < 64; n++) begin
        xr = $random(seed) % 20000; xi = $random(seed) % 20000; sr[n] = xr; si[n] = xi;
        addr = n; load = 1; @(posedge clk); #1;
      end
      load = 0; start = 1; @(posedge clk); #1 start = 0;
      wait (!busy); #1;
      for (int k = 0; k < 64; k++) begin
        er = 0; ei = 0;
        for (int n = 0; n < 64; n++) begin
          c = $cos(6.283185307179586 * ((n * k) % 64) / 64); s = -$sin(6.283185307179586 * ((n * k) % 64) / 64);
          er += (sr[n] * c - si[n] * s) / 64; ei += (sr[n] * s + si[n] * c) / 64;
        end
        addr = k; #1;
        noise += (yr - er) ** 2 + (yi - ei) ** 2; power += er ** 2 + ei ** 2;
      end
      @(posedge clk); #1;
    end
    $display("20 transforms of 64 points: %0d clocks each, %0d clashes in a bank", clocks / 20, same);
    $display("signal to rounding noise: %4.1f dB", 10 * $log10(power / noise));
    $finish;
  end
endmodule
