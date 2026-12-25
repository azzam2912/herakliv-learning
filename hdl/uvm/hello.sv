import uvm_pkg::*;
`include "uvm_macros.svh"

class hello_test extends uvm_test;
  `uvm_component_utils(hello_test)      // register with the factory

  function new(string name, uvm_component parent);
    super.new(name, parent);
  endfunction

  function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    `uvm_info("PHASE", "build: create components", UVM_LOW)
  endfunction

  task run_phase(uvm_phase phase);
    phase.raise_objection(this);        // "not done yet"
    #100;
    `uvm_info("PHASE", "run: the only phase that takes time", UVM_LOW)
    phase.drop_objection(this);
  endtask

  function void report_phase(uvm_phase phase);
    `uvm_info("PHASE", "report: sum up", UVM_LOW)
  endfunction
endclass

module hello;
  initial run_test("hello_test");
endmodule
