// 8N1 transmitter: start bit 0, eight data bits LSB first, stop bit 1.
module uart_tx #(parameter int DIV = 104) (   // 12 MHz / 115200 baud
  input  logic       clk, rst,
  input  logic       valid,
  input  logic [7:0] data,
  output logic       ready, tx
);
  logic [9:0] shift;                    // stop, data, start
  logic [3:0] left;                     // bits still to send
  localparam int TW = $clog2(DIV);
  localparam logic [TW-1:0] LAST = DIV - 1;
  logic [TW-1:0] tick;

  assign ready = (left == 0);
  assign tx    = shift[0];

  always_ff @(posedge clk) begin
    if (rst) begin
      shift <= '1;                      // an idle line is high
      left  <= '0;
      tick  <= '0;
    end else if (ready) begin
      if (valid) begin
        shift <= {1'b1, data, 1'b0};
        left  <= 4'd10;
        tick  <= '0;
      end
    end else if (tick == LAST) begin
      tick  <= '0;
      shift <= {1'b1, shift[9:1]};
      left  <= left - 1'b1;
    end else tick <= tick + 1'b1;
  end
endmodule
