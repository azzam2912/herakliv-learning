class fifo_monitor extends uvm_monitor;
  `uvm_component_utils(fifo_monitor)
  virtual fifo_if vif;
  uvm_analysis_port #(fifo_item) ap;    // broadcast to anyone who listens
  function new(string name, uvm_component parent); super.new(name, parent); endfunction

  function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    ap = new("ap", this);
    if (!uvm_config_db#(virtual fifo_if)::get(this, "", "vif", vif))
      `uvm_fatal("NOVIF", "no interface in the config_db")
  endfunction

  task run_phase(uvm_phase phase);
    fifo_item t;
    forever begin
      @(posedge vif.clk iff !vif.rst);  // sampled before the DUT updates
      t = fifo_item::type_id::create("t");
      t.push = vif.push; t.pop   = vif.pop;  t.din  = vif.din;
      t.full = vif.full; t.empty = vif.empty; t.dout = vif.dout;
      ap.write(t);
    end
  endtask
endclass
