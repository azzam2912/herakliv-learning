package bus_pkg;
  typedef enum logic [1:0] {IDLE, READ, WRITE} cmd_t;

  typedef struct packed {
    cmd_t        cmd;
    logic [5:0]  addr;
    logic [7:0]  data;
  } req_t;                              // 16 bits, first field on top
endpackage

interface vr_if #(parameter type T = logic) (input logic clk);
  logic valid, ready;
  T     data;
  modport source (output valid, data, input ready);
  modport sink   (input valid, data, output ready);
endinterface

module regfile import bus_pkg::*; (
  input logic clk, rst,
  vr_if.sink  req,
  output logic [7:0] rdata
);
  logic [7:0] mem [64];
  assign req.ready = !rst;
  always_ff @(posedge clk)
    if (req.valid && req.ready)
      unique case (req.data.cmd)
        WRITE:   mem[req.data.addr] <= req.data.data;
        READ:    rdata <= mem[req.data.addr];
        IDLE:    ;
      endcase
endmodule

module tb_types;
  import bus_pkg::*;
  logic clk = 0, rst = 1;
  logic [7:0] rdata;
  always #5 clk = ~clk;

  vr_if #(req_t) bus (clk);
  regfile dut (.clk, .rst, .req(bus.sink), .rdata);

  task automatic send(cmd_t c, logic [5:0] a, logic [7:0] d = 0);
    bus.valid = 1;
    bus.data  = '{cmd: c, addr: a, data: d};
    @(negedge clk) bus.valid = 0;
  endtask

  initial begin
    bus.valid = 0;
    @(negedge clk) rst = 0;
    send(WRITE, 6'h05, 8'hA7);
    $display("%s as bits: %b, %0d bits", bus.data.cmd.name(), bus.data, $bits(req_t));
    send(READ, 6'h05);
    $display("read back %h", rdata);
    $finish(0);
  end
endmodule
