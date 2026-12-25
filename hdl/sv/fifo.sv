module fifo #(parameter int W = 8, DEPTH = 4) (
  input  logic         clk, rst,
  input  logic         push, pop,
  input  logic [W-1:0] din,
  output logic [W-1:0] dout,
  output logic         full, empty
);
  localparam int AW = $clog2(DEPTH);    // DEPTH must be a power of two
  logic [W-1:0] mem [DEPTH];
  logic [AW:0]  wp, rp;

  assign empty = (wp == rp);
`ifdef BUG
  assign full = (wp - rp) == DEPTH;     // looks right, but see the assertions lesson
`else
  wire [AW:0] used = wp - rp;           // AW+1 bits, so the subtraction wraps correctly
  assign full = used == DEPTH;
`endif
  assign dout  = mem[rp[AW-1:0]];

  always_ff @(posedge clk) begin
    if (rst) begin
      wp <= '0;
      rp <= '0;
    end else begin
      if (push && !full) begin
        mem[wp[AW-1:0]] <= din;
        wp <= wp + 1'b1;
      end
      if (pop && !empty) rp <= rp + 1'b1;
    end
  end
endmodule
