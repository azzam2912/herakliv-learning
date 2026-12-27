// A 64-point FFT that takes one number per clock without ever stopping: six stages, each with a delay
// line of 32, 16, 8, 4, 2 and 1 numbers. The results come out in bit-reversed order.
module stage #(parameter D = 32) (
  input  logic               clk, rst, valid,
  input  logic signed [15:0] xr, xi,
  output logic               ready,
  output logic signed [15:0] yr, yi
);
  localparam B = $clog2(2 * D);
  logic [31:0] line [0:D-1];
  logic [B-1:0] n;
  logic primed;
  logic signed [15:0] ar, ai, sr, si, dr, di, wr, wi, tr, ti;
  logic signed [35:0] pr, pi;
  logic second;                                       // the partner has arrived
  assign second = n[B-1];
  assign {ar, ai} = line[D-1];
  // Sum and difference of numbers D apart; then the waiting differences are turned by w.
  butterfly pair (ar, ai, xr, xi, 16'sd16384, 16'sd0, sr, si, dr, di);
  twiddle   t (5'((n % D) * (32 / D)), wr, wi);
  cmul      turn (ar, ai, wr, wi, pr, pi);
  narrow #(14) r0 (pr, tr);
  narrow #(14) r1 (pi, ti);

  always_ff @(posedge clk) begin
    if (rst) begin n <= '0; primed <= 1'b0; ready <= 1'b0; end
    else begin
      ready <= valid && (second || primed);
      if (valid) begin
        n <= n + 1'b1;
        if (second) primed <= 1'b1;
        line[0] <= second ? {dr, di} : {xr, xi};
        for (int i = 1; i < D; i++) line[i] <= line[i-1];
        yr <= second ? sr : tr; yi <= second ? si : ti;
      end
    end
  end
endmodule

module fft_pipeline (
  input  logic               clk, rst, valid,
  input  logic signed [15:0] xr, xi,
  output logic               ready,
  output logic signed [15:0] yr, yi
);
  logic v [0:6];
  logic signed [15:0] r [0:6], i [0:6];
  assign v[0] = valid; assign r[0] = xr; assign i[0] = xi;
  for (genvar s = 0; s < 6; s++) begin : chain
    stage #(32 >> s) st (clk, rst, v[s], r[s], i[s], v[s+1], r[s+1], i[s+1]);
  end
  assign ready = v[6]; assign yr = r[6]; assign yi = i[6];
endmodule
