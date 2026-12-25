class fifo_item extends uvm_sequence_item;
  rand bit       push, pop;
  rand bit [7:0] din;
  bit [7:0]      dout;                  // filled in by the monitor
  bit            full, empty;

  `uvm_object_utils(fifo_item)
  function new(string name = "fifo_item"); super.new(name); endfunction

  function string convert2string();
    return $sformatf("push=%b din=%h pop=%b dout=%h full=%b empty=%b", push, din, pop, dout, full, empty);
  endfunction
endclass
