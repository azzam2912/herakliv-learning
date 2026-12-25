// No stimulus: the solver chooses every input, in every cycle.
module fifo_formal (input logic clk, rst, push, pop, input logic [7:0] din);
  logic [7:0] dout;
  logic full, empty;
  fifo dut (.clk, .rst, .push, .pop, .din, .dout, .full, .empty);

`ifdef INVARIANT
  (* hierconn *) wire [2:0] \dut.wp , \dut.rp ;   // Yosys: look inside the FIFO
  wire [2:0] dut_level = \dut.wp - \dut.rp ;
`endif
  logic [3:0] level = 0;
  logic started = 0;                    // the first cycle is a reset
  always_ff @(posedge clk) begin
    started <= 1;
    if (rst) level <= 0;
    else     level <= level + (push && !full) - (pop && !empty);
  end

  always_comb if (!started) assume (rst);
  always_comb if (started) begin
    assert (level <= 4);
    assert (full  == (level == 4));
    assert (empty == (level == 0));
`ifdef INVARIANT
    assert (level == dut_level);        // ties our counter to the pointers
`endif
  end
endmodule
