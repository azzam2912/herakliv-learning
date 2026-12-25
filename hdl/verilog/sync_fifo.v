module sync_fifo #(parameter W = 8, DEPTH = 4, AW = 2) (
  input  wire         clk, rst,
  input  wire         push, pop,
  input  wire [W-1:0] din,
  output wire [W-1:0] dout,
  output wire         full, empty
);
  reg [W-1:0] mem [0:DEPTH-1];
  reg [AW:0]  wp, rp;                   // one extra bit tells full from empty

  wire do_push = push && !full;
  wire do_pop  = pop  && !empty;

  assign empty = (wp == rp);
  assign full  = (wp[AW] != rp[AW]) && (wp[AW-1:0] == rp[AW-1:0]);
  assign dout  = mem[rp[AW-1:0]];

  always @(posedge clk) begin
    if (rst) begin
      wp <= 0;
      rp <= 0;
    end else begin
      if (do_push) begin
        mem[wp[AW-1:0]] <= din;
        wp <= wp + 1'b1;
      end
      if (do_pop) rp <= rp + 1'b1;
    end
  end
endmodule
