class fifo_driver extends uvm_driver #(fifo_item);
  `uvm_component_utils(fifo_driver)
  virtual fifo_if vif;
  function new(string name, uvm_component parent); super.new(name, parent); endfunction

  function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    if (!uvm_config_db#(virtual fifo_if)::get(this, "", "vif", vif))
      `uvm_fatal("NOVIF", "no interface in the config_db")
  endfunction

  task run_phase(uvm_phase phase);
    vif.push <= 0; vif.pop <= 0; vif.din <= 0;
    @(negedge vif.clk iff !vif.rst);
    forever begin
      seq_item_port.get_next_item(req);
      vif.push <= req.push;
      vif.pop  <= req.pop;
      vif.din  <= req.din;
      @(negedge vif.clk);               // the DUT samples in between
      seq_item_port.item_done();
    end
  endtask
endclass
