// SPI controller, mode 0: the clock idles low, both sides sample on the rising edge and change on the falling edge.
module spi_controller #(parameter W = 16, HALF = 4) (   // HALF: system clocks per half period of sclk
  input  logic         clk, rst,
  input  logic         start,
  input  logic [W-1:0] tx,
  output logic [W-1:0] rx,
  output logic         busy, done,
  output logic         sclk, mosi, cs_n,
  input  logic         miso
);
  logic [W-1:0]            shift;
  logic [$clog2(HALF)-1:0] tick;
  logic [$clog2(W):0]      left;
  logic                    bit_in;

  assign mosi = shift[W-1];
  assign rx   = shift;

  always_ff @(posedge clk) begin
    done <= 1'b0;
    if (rst) begin
      busy <= 1'b0; sclk <= 1'b0; cs_n <= 1'b1; tick <= '0; left <= '0; shift <= '0;
    end else if (!busy) begin
      if (start) begin
        busy <= 1'b1; cs_n <= 1'b0; shift <= tx; left <= W; tick <= '0;
      end
    end else if (tick != HALF - 1) begin
      tick <= tick + 1'b1;
    end else begin
      tick <= '0;
      if (left == 0) begin                       // half a period of rest, then release the chip
        busy <= 1'b0; cs_n <= 1'b1; done <= 1'b1;
      end else if (!sclk) begin
        sclk <= 1'b1; bit_in <= miso;            // rising edge: sample
      end else begin
        sclk <= 1'b0; shift <= {shift[W-2:0], bit_in}; left <= left - 1'b1;   // falling edge: next bit
      end
    end
  end
endmodule
