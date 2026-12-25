class fifo_seq extends uvm_sequence #(fifo_item);
  `uvm_object_utils(fifo_seq)
  int n = 200, push_w = 5, pop_w = 5;   // weights out of 10
  function new(string name = "fifo_seq"); super.new(name); endfunction

  task body();
    repeat (n) begin
      req = fifo_item::type_id::create("req");
      start_item(req);                  // wait for the driver's turn
      if (!req.randomize() with { push dist {1 := push_w, 0 := 10 - push_w};
                                  pop  dist {1 := pop_w,  0 := 10 - pop_w}; })
        `uvm_fatal("RAND", "randomize failed")
      finish_item(req);                 // hand it over, wait until driven
    end
  endtask
endclass
