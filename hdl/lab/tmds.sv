// The TMDS encoder of DVI and HDMI: 8 bits become 10 with few transitions and, over time, as many ones as zeros.
module tmds_encoder (
  input  logic       clk, rst,
  input  logic [7:0] d,
  input  logic [1:0] ctl,
  input  logic       show,          // 0 during blanking: send one of four control words
  output logic [9:0] q
);
  logic [8:0] m;                    // step 1: chain of XOR or XNOR, whichever changes less often
  logic [3:0] ones_d, ones_m;
  logic       use_xnor;
  logic signed [4:0] excess, tally; // ones minus zeros: of this word, and of everything sent so far

  function automatic logic [7:0] chain(input logic [7:0] x, input logic invert);
    chain[0] = x[0];
    for (int i = 1; i < 8; i++) chain[i] = chain[i-1] ^ x[i] ^ invert;
  endfunction

  assign ones_d   = $countones(d);
  assign use_xnor = ones_d > 4 || (ones_d == 4 && !d[0]);
  assign m        = {~use_xnor, chain(d, use_xnor)};
  assign ones_m   = $countones(m[7:0]);
  assign excess   = $signed({1'b0, ones_m}) * 2 - 8;

  always_ff @(posedge clk) begin    // step 2: send the word or its inverse, whichever pulls the tally to zero
    if (rst || !show) begin
      tally <= '0;
      case (ctl)
        2'b00: q <= 10'b1101010100;
        2'b01: q <= 10'b0010101011;
        2'b10: q <= 10'b0101010100;
        2'b11: q <= 10'b1010101011;
      endcase
    end else if (tally == 0 || excess == 0) begin
      q     <= {~m[8], m[8], m[8] ? m[7:0] : ~m[7:0]};
      tally <= m[8] ? tally + excess : tally - excess;
    end else if ((tally > 0) == (excess > 0)) begin
      q     <= {1'b1, m[8], ~m[7:0]};
      tally <= tally + $signed({3'b0, m[8], 1'b0}) - excess;
    end else begin
      q     <= {1'b0, m[8], m[7:0]};
      tally <= tally - $signed({3'b0, ~m[8], 1'b0}) + excess;
    end
  end
endmodule
