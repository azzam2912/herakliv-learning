module alu #(parameter W = 8) (
  input  wire [W-1:0] a, b,
  input  wire [1:0]   op,
  output reg  [W-1:0] y,
  output wire         zero
);
  always @* begin
    case (op)
      2'b00:   y = a + b;
      2'b01:   y = a - b;
      2'b10:   y = a & b;
      default: y = a | b;
    endcase
  end
  assign zero = (y == 0);
endmodule
