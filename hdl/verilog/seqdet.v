// Raises "found" when the last four bits were 1011. Overlaps count.
module seqdet (input wire clk, rst, x, output reg found);
  localparam S0 = 2'd0, S1 = 2'd1, S10 = 2'd2, S101 = 2'd3;
  reg [1:0] state, next;

  always @* begin                       // next-state logic
    case (state)
      S0:      next = x ? S1   : S0;
      S1:      next = x ? S1   : S10;
      S10:     next = x ? S101 : S0;
      default: next = x ? S1   : S10;
    endcase
  end

  always @(posedge clk) begin           // state register and output
    if (rst) begin
      state <= S0;
      found <= 1'b0;
    end else begin
      state <= next;
      found <= (state == S101) && x;
    end
  end
endmodule
