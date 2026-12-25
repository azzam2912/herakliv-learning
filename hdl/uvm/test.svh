class fifo_test extends uvm_test;
  `uvm_component_utils(fifo_test)
  fifo_env env;
  function new(string name, uvm_component parent); super.new(name, parent); endfunction

  function void build_phase(uvm_phase phase);
    super.build_phase(phase);
    env = fifo_env::type_id::create("env", this);
  endfunction

  task play(int push_w, int pop_w);
    fifo_seq s = fifo_seq::type_id::create("s");
    s.push_w = push_w;
    s.pop_w  = pop_w;
    s.start(env.agt.sqr);               // returns when body() is done
  endtask

  task run_phase(uvm_phase phase);
    phase.raise_objection(this);
    play(5, 5);                         // balanced
    play(9, 2);                         // fill it up
    play(2, 9);                         // drain it
    phase.drop_objection(this);
  endtask

  function void report_phase(uvm_phase phase);
    uvm_report_server s = uvm_report_server::get_server();
    if (s.get_severity_count(UVM_ERROR) == 0) `uvm_info("RESULT", "TEST PASSED", UVM_NONE)
    else                                      `uvm_info("RESULT", "TEST FAILED", UVM_NONE)
  endfunction
endclass
