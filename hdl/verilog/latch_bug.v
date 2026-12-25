module latch_bug (
  input  wire       en,
  input  wire [3:0] d,
  output reg  [3:0] q
);
  always @* begin
    if (en) q = d;      // no else: q must remember its old value
  end
endmodule
