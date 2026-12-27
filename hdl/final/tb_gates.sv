// The gates of the finished chip in place of the source, with the two memories back at its pins.
module spectrum (
  input  logic               clk, rst, valid,
  input  logic signed [15:0] x,
  output logic               put,
  output logic [8:0]         column,
  output logic [7:0]         height
);
  logic [31:0] md, mq;
  logic [15:0] rd, rq;
  logic [9:0]  mf, mt, rf, rt;
  logic mw, rw;
  chip gates (.clk, .rst, .valid, .x, .put, .column, .height,
    .\mem.write (mw), .\mem.to (mt), .\mem.from (mf), .\mem.d (md), .\mem.q (mq),
    .\ring.write (rw), .\ring.to (rt), .\ring.from (rf), .\ring.d (rd), .\ring.q (rq));
  ram #(32) mem  (clk, mw, mt, mf, md, mq);
  ram #(16) ring (clk, rw, rt, rf, rd, rq);
endmodule
