// A 3x3 image filter that takes one pixel per clock. Only two rows are stored, never the whole picture.
module window_filter #(parameter W = 8) (
  input  logic       clk, rst, valid_in,
  input  logic [7:0] pixel,
  output logic       valid_out,
  output logic [7:0] result
);
  logic [7:0] row1 [0:W-1], row2 [0:W-1];     // the row above, and the one above that
  logic [7:0] w [0:2][0:2];                   // the nine pixels under the filter
  logic [$clog2(W)-1:0] x;
  logic [15:0] y;
  logic        ready;
  logic [11:0] sum;

  always_ff @(posedge clk) begin
    if (rst) begin
      x <= '0; y <= '0; ready <= 1'b0;
    end else begin
      ready <= valid_in && x >= 2 && y >= 2;
      if (valid_in) begin
        for (int r = 0; r < 3; r++) begin w[r][0] <= w[r][1]; w[r][1] <= w[r][2]; end
        w[0][2] <= row2[x]; w[1][2] <= row1[x]; w[2][2] <= pixel;
        row2[x] <= row1[x]; row1[x] <= pixel;
        x <= x == W - 1 ? '0 : x + 1'b1;
        if (x == W - 1) y <= y + 1'b1;
      end
    end
  end

  // Weights 1 2 1 / 2 4 2 / 1 2 1: only shifts and additions, and the division by 16 drops four bits.
  assign sum = w[0][0] + 2*w[0][1] + w[0][2] + 2*w[1][0] + 4*w[1][1] + 2*w[1][2] + w[2][0] + 2*w[2][1] + w[2][2];
  assign result    = sum[11:4];
  assign valid_out = ready;
endmodule
