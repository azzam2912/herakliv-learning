// From the single bit of a PDM microphone to 16-bit samples: three running sums, keep one in 64, three differences.
module cic (
  input  logic               clk, rst, tick, pdm,     // tick: a new bit has arrived
  output logic               valid,
  output logic signed [15:0] x
);
  logic signed [19:0] i1, i2, i3, d0, d1, d2, c1, c2, c3;
  logic [5:0] n;

  assign c1 = i3 - d0;
  assign c2 = c1 - d1;
  assign c3 = c2 - d2;                                // between -2^18 and 2^18

  always_ff @(posedge clk) begin
    valid <= 1'b0;
    if (rst) begin i1 <= '0; i2 <= '0; i3 <= '0; d0 <= '0; d1 <= '0; d2 <= '0; n <= '0; end
    else if (tick) begin
      i1 <= i1 + (pdm ? 20'sd1 : -20'sd1);            // these wrap around, and that does no harm
      i2 <= i2 + i1;
      i3 <= i3 + i2;
      n  <= n + 1'b1;
      if (n == 0) begin
        d0 <= i3; d1 <= c1; d2 <= c2;
        valid <= 1'b1;
        x <= c3 == 20'sh40000 ? 16'sh7fff : c3[18:3];
      end
    end
  end
endmodule
