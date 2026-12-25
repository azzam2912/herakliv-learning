package fifo_pkg;
  import uvm_pkg::*;
  `include "uvm_macros.svh"
  `include "item.svh"
  `include "sequence.svh"
  `include "driver.svh"
  `include "monitor.svh"
  `include "scoreboard.svh"
  `include "env.svh"
  `include "test.svh"
endpackage

module tb_top;
  import uvm_pkg::*;
  import fifo_pkg::*;

  logic clk = 0;
  always #5 clk = ~clk;

  fifo_if bus (clk);
  fifo dut (.clk, .rst(bus.rst), .push(bus.push), .pop(bus.pop), .din(bus.din),
            .dout(bus.dout), .full(bus.full), .empty(bus.empty));

  initial begin
    bus.rst = 1;
    repeat (3) @(negedge clk);
    bus.rst = 0;
  end

  initial begin
    uvm_config_db#(virtual fifo_if)::set(null, "*", "vif", bus);
    run_test();                         // name comes from +UVM_TESTNAME
  end
endmodule
