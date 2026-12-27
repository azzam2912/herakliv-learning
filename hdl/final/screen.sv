// 640 x 480 pictures from a clock of 25 MHz: 512 bars in the middle, and a line for every 12 dB.
module screen (
  input  logic       clk, rst, put,
  input  logic [8:0] column,
  input  logic [7:0] height,
  output logic       hsync, vsync, show, bar, line
);
  logic [7:0] bars [0:511], tall;
  logic [9:0] h, v, k, up;
  logic       hs, vs, sh, middle;
  assign k = h - 10'd64;

  always_ff @(posedge clk) begin
    if (put) bars[column] <= height;
    if (rst) begin h <= '0; v <= '0; end
    else if (h == 799) begin h <= '0; v <= v == 524 ? '0 : v + 1'b1; end
    else h <= h + 1'b1;

    tall   <= bars[k[8:0]];                           // the memory needs one clock, so the rest waits as well
    up     <= 10'd479 - v;                            // counted from the bottom
    hs     <= ~(h >= 656 && h < 752);
    vs     <= ~(v >= 490 && v < 492);
    sh     <= h < 640 && v < 480 && !rst;
    middle <= h >= 64 && h < 576;

    {hsync, vsync, show} <= {hs, vs, sh};             // one more, so that comparing gets a clock of its own
    bar    <= sh && middle && up[9:1] < {1'b0, tall};
    line   <= sh && middle && up[5:0] == 0;
  end
endmodule
