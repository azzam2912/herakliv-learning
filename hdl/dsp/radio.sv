// The front of a digital radio: multiply by a sine and a cosine, then lower the rate 16 times with a
// CIC filter: three running sums, keep every 16th value, three differences. No multiplier in the filter.
module cic #(parameter W = 28) (
  input  logic                clk, rst,
  input  logic signed [15:0]  x,
  output logic                ready,
  output logic signed [W-1:0] y
);
  logic signed [W-1:0] s1, s2, s3, d0, d1, d2;        // 16 + 3 log2(16) = 28 bits; overflow is harmless
  logic [3:0] n;
  always_ff @(posedge clk) begin
    ready <= 1'b0;
    if (rst) begin s1 <= '0; s2 <= '0; s3 <= '0; d0 <= '0; d1 <= '0; d2 <= '0; n <= '0; y <= '0; end
    else begin
      s1 <= s1 + x; s2 <= s2 + s1; s3 <= s3 + s2;
      n <= n + 1'b1;
      if (n == 15) begin
        d0 <= s3; d1 <= s3 - d0; d2 <= (s3 - d0) - d1;
        y <= ((s3 - d0) - d1) - d2; ready <= 1'b1;
      end
    end
  end
endmodule

module mixer (input logic clk, rst, input logic [15:0] step, input logic signed [11:0] x, output logic signed [15:0] i, q);
  logic [15:0] phase;                                 // one turn is 2^16
  logic signed [11:0] c, s;
  logic signed [23:0] pi, pq;
  function automatic logic signed [11:0] table_(input logic [9:0] a); table_ = $rtoi(2047.0 * $cos(6.283185307179586 * a / 1024.0)); endfunction
  assign c = table_(phase[15:6]); assign s = table_(phase[15:6] - 10'd256);
  assign pi = x * c; assign pq = -(x * s);
  always_ff @(posedge clk) if (rst) begin phase <= '0; i <= '0; q <= '0; end else begin phase <= phase + step; i <= pi >>> 8; q <= pq >>> 8; end
endmodule

module tb_radio;
  logic clk = 0, rst = 1, ready, r2, r3;
  logic signed [11:0] x;
  logic signed [15:0] i, q;
  logic signed [27:0] yi, yq;
  logic signed [47:0] wide;
  int wrong = 0, compared = 0, wraps = 0;
  real tone, power, level [3];
  mixer        m (clk, rst, 16'd13107, x, i, q);       // tuned to 0.2 of the sampling rate
  cic          a (clk, rst, i, ready, yi);
  cic          b (clk, rst, q, r2, yq);
  cic #(48)    c (clk, rst, i, r3, wide);              // wide enough never to overflow
  always #5 clk = ~clk;
  always @(negedge clk) if (ready) begin
    compared++; if (yi !== wide) wrong++;
    if (c.s3 > 48'sd134217727 || c.s3 < -48'sd134217728) wraps++;
  end
  initial begin
    for (int k = 0; k < 3; k++) begin                  // the wanted signal, a neighbour, and one that folds onto it
      tone = 13107 / 65536.0 + (k == 0 ? 0.002 : k == 1 ? 0.0323 : 0.0625 + 0.002);
      rst = 1; x = 0; repeat (2) @(posedge clk); #1 rst = 0; power = 0;
      for (int n = 0; n < 8096; n++) begin
        x = $rtoi(1800 * $cos(6.283185307179586 * tone * n)); @(posedge clk); #1;
        if (n >= 96 && ready) power += (1.0 * yi) ** 2 + (1.0 * yq) ** 2;
      end
      level[k] = 10 * $log10(power);
    end
    $display("neighbour at 0.0323 of the sampling rate: %5.1f dB", level[1] - level[0]);
    $display("one at 1/16 + 0.002, which folds onto the wanted one: %5.1f dB", level[2] - level[0]);
    $display("%0d outputs against sums that never overflow: %0d wrong; the 28-bit sum had overflowed %0d times", compared, wrong, wraps);
    $finish;
  end
endmodule
