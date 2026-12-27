// CORDIC: rotations by atan(2^-i), which need only shifts and additions. One step per clock.
module cordic #(parameter W = 18, STEPS = 16) (
  input  logic                clk, vectoring,         // 0: turn by z, 1: turn onto the x axis
  input  logic signed [W-1:0] x0, y0, z0,             // z: one full turn is 2^W
  output logic signed [W-1:0] xn, yn, zn
);
  wire signed [W-1:0] x [0:STEPS], y [0:STEPS], z [0:STEPS];
  wire mode [0:STEPS];
  function automatic logic signed [W-1:0] angle(input int i);
    return $rtoi($atan(2.0 ** (-i)) / 6.283185307179586 * 2.0 ** W + 0.5);
  endfunction
  // The steps add up to 99.9 degrees at most, so half a turn is taken off first where needed.
  logic flip;
  assign flip = vectoring ? x0 < 0 : z0[W-1] != z0[W-2];
  assign x[0] = flip ? -x0 : x0;
  assign y[0] = flip ? -y0 : y0;
  assign z[0] = {z0[W-1] ^ flip, z0[W-2:0]};
  assign mode[0] = vectoring;
  for (genvar i = 0; i < STEPS; i++) begin : step
    logic left, m;
    logic signed [W-1:0] a, b, c;
    assign left = mode[i] ? y[i] < 0 : z[i] >= 0;     // which way to turn
    always_ff @(posedge clk) begin
      a <= left ? x[i] - (y[i] >>> i) : x[i] + (y[i] >>> i);
      b <= left ? y[i] + (x[i] >>> i) : y[i] - (x[i] >>> i);
      c <= left ? z[i] - angle(i) : z[i] + angle(i);
      m <= mode[i];
    end
    assign x[i+1] = a; assign y[i+1] = b; assign z[i+1] = c; assign mode[i+1] = m;
  end
  assign xn = x[STEPS]; assign yn = y[STEPS]; assign zn = z[STEPS];
endmodule

module tb_cordic;
  localparam W = 18;
  localparam real PI = 3.141592653589793, GAIN = 1.646760258;
  logic clk = 0, vectoring = 0;
  logic signed [W-1:0] x0, y0, z0, x8, y8, z8, xn, yn, zn;
  real e, worst8 = 0, worst16 = 0, size = 0, turn = 0, r, t, d;
  cordic #(W, 8)  eight   (clk, vectoring, x0, y0, z0, x8, y8, z8);
  cordic #(W, 16) sixteen (clk, vectoring, x0, y0, z0, xn, yn, zn);
  always #5 clk = ~clk;
  function automatic real mag(input real v); return v < 0 ? -v : v; endfunction
  initial begin
    x0 = $rtoi(65536 / GAIN + 0.5); y0 = 0;
    for (int k = 0; k < 1000; k++) begin
      z0 = k * 262; repeat (17) @(posedge clk); #1; t = 2 * PI * (k * 262) / 2.0 ** W;
      e = mag(y8 / 65536.0 - $sin(t)); if (e > worst8) worst8 = e;
      e = mag(yn / 65536.0 - $sin(t)); if (e > worst16) worst16 = e;
    end
    $display("sine, 1000 angles: largest error %8.6f after 8 steps, %8.6f after 16", worst8, worst16);
    vectoring = 1;
    for (int k = 0; k < 1000; k++) begin
      t = 2 * PI * k / 1000.0 - PI + 0.001; r = 20000 + 30 * k;
      x0 = $rtoi(r * $cos(t)); y0 = $rtoi(r * $sin(t)); z0 = 0; repeat (17) @(posedge clk); #1;
      e = mag(xn / (GAIN * $sqrt(1.0 * x0 * x0 + 1.0 * y0 * y0)) - 1); if (e > size) size = e;
      d = 360.0 * zn / 2.0 ** W - $atan2(1.0 * y0, 1.0 * x0) * 180 / PI; if (d > 180) d -= 360; if (d < -180) d += 360;
      if (mag(d) > turn) turn = mag(d);
    end
    $display("length and angle, 1000 vectors: largest errors %7.5f%% and %7.5f degrees", 100 * size, turn);
    $finish;
  end
endmodule
