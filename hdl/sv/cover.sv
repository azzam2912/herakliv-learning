module cover_demo;
  logic clk = 0, rst = 1, push = 0, pop = 0, full, empty;
  logic [7:0] din = 0, dout;
  int   level = 0;
  always #5 clk = ~clk;
  fifo dut (.*);

  covergroup fifo_cg @(posedge clk iff !rst);
    cp_level: coverpoint level {
      bins empty  = {0};
      bins middle = {[1:3]};
      bins full   = {4};
    }
    cp_op: coverpoint {push, pop} {
      bins idle = {2'b00};
      bins pop  = {2'b01};
      bins push = {2'b10};
      bins both = {2'b11};
    }
    level_x_op: cross cp_level, cp_op;
  endgroup
  fifo_cg cg = new();

  always_ff @(posedge clk)
    if (rst) level <= 0;
    else     level <= level + int'(push && !full) - int'(pop && !empty);

  task automatic drive(int n, int push_pct, int pop_pct);
    repeat (n) begin
      @(negedge clk);
      push = $urandom_range(99) < push_pct;
      pop  = $urandom_range(99) < pop_pct;
    end
  endtask

  function automatic void report(string when_);
    $display("%s: level %0.0f%%, op %0.0f%%, cross %0.0f%%", when_,
      cg.cp_level.get_inst_coverage(), cg.cp_op.get_inst_coverage(), cg.level_x_op.get_inst_coverage());
  endfunction

  initial begin
    @(negedge clk) rst = 0;
    drive(500, 10, 90);  report("mostly pop");
    drive(500, 90, 10);  report("+ mostly push");
    drive(500, 50, 50);  report("+ balanced");
    $finish(0);
  end
endmodule
