class fifo_scoreboard extends uvm_subscriber #(fifo_item);
  `uvm_component_utils(fifo_scoreboard)
  localparam int DEPTH = 4;
  byte unsigned model[$];               // the reference: a queue
  int checked = 0;
  function new(string name, uvm_component parent); super.new(name, parent); endfunction

  function void write(fifo_item t);
    if (t.full != (model.size() == DEPTH) || t.empty != (model.size() == 0))
      `uvm_error("FLAG", $sformatf("%0d words inside, but %s", model.size(), t.convert2string()))
    if (t.pop && model.size() > 0) begin
      if (t.dout != model[0])
        `uvm_error("DATA", $sformatf("want %h, %s", model[0], t.convert2string()))
      checked++;
    end
    // Decide with the model's own state, not with the DUT's flags.
    begin
      bit take = t.push && model.size() < DEPTH;
      if (t.pop && model.size() > 0) void'(model.pop_front());
      if (take) model.push_back(t.din);
    end
  endfunction

  function void report_phase(uvm_phase phase);
    `uvm_info("SCORE", $sformatf("%0s", checked > 100 ? "more than 100 words checked" : "too little traffic"), UVM_LOW)
  endfunction
endclass
