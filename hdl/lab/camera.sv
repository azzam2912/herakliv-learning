// Pixels from a camera with its own clock. The camera sends each RGB565 pixel as two bytes; href marks a row, vsync a new picture.
module camera_in (
  input  logic        pclk, rst,
  input  logic        vsync, href,
  input  logic [7:0]  data,
  output logic        valid,
  output logic [15:0] pixel,
  output logic [9:0]  x, y
);
  logic       second, row_open;
  logic [7:0] first;
  logic [9:0] next_x;

  always_ff @(posedge pclk) begin
    valid <= 1'b0;
    if (rst || vsync) begin
      second <= 1'b0; next_x <= '0; y <= '0; row_open <= 1'b0;
    end else if (href) begin
      row_open <= 1'b1;
      second   <= ~second;
      if (!second) first <= data;
      else begin
        pixel <= {first, data}; valid <= 1'b1; x <= next_x; next_x <= next_x + 1'b1;
      end
    end else begin                       // between rows: a lost byte can spoil one row, never the next
      second <= 1'b0; next_x <= '0;
      if (row_open) y <= y + 1'b1;
      row_open <= 1'b0;
    end
  end
endmodule
