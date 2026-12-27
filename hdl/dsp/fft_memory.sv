// A 64-point FFT with one butterfly and two memory banks. Every butterfly needs two numbers at once;
// the bank of a number is the parity of its address, so the two are never in the same bank.
module fft_memory (
  input  logic               clk, rst, load, start,
  input  logic [5:0]         addr,                    // of the number written or read from outside
  input  logic signed [15:0] xr, xi,
  output logic signed [15:0] yr, yi,
  output logic               busy
);
  logic [31:0] bank0 [0:31], bank1 [0:31];
  logic [2:0] s;                                      // stage
  logic [4:0] j;                                      // butterfly within the stage
  logic [5:0] p, q, low, in;
  logic [31:0] a, b, sum, diff, out;
  logic signed [15:0] wr, wi;

  assign low = (6'd1 << s) - 1'b1;
  assign p = (({1'b0, j} & ~low) << 1) | ({1'b0, j} & low);  // j with a 0 pushed in at bit s
  assign q = p | (6'd1 << s);                         // and with a 1
  assign a = ^p ? bank1[p[5:1]] : bank0[p[5:1]];
  assign b = ^q ? bank1[q[5:1]] : bank0[q[5:1]];
  twiddle   t ((j & low[4:0]) << (3'd5 - s), wr, wi);
  butterfly f (a[31:16], a[15:0], b[31:16], b[15:0], wr, wi, sum[31:16], sum[15:0], diff[31:16], diff[15:0]);

  assign in  = {addr[0], addr[1], addr[2], addr[3], addr[4], addr[5]};  // the input goes in bit-reversed
  assign out = ^addr ? bank1[addr[5:1]] : bank0[addr[5:1]];
  assign {yr, yi} = out;

  always_ff @(posedge clk) begin
    if (rst) busy <= 1'b0;
    else if (load) begin if (^in) bank1[in[5:1]] <= {xr, xi}; else bank0[in[5:1]] <= {xr, xi}; end
    else if (start) begin busy <= 1'b1; s <= '0; j <= '0; end
    else if (busy) begin                              // one write per bank, back where the numbers came from
      if (^p) begin bank1[p[5:1]] <= sum;  bank0[q[5:1]] <= diff; end
      else    begin bank0[p[5:1]] <= sum;  bank1[q[5:1]] <= diff; end
      j <= j + 1'b1;
      if (j == 31) begin s <= s + 1'b1; if (s == 5) busy <= 1'b0; end
    end
  end
endmodule
