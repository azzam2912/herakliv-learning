module race;
  reg clk = 0;
  reg d = 0, a1 = 0, a2 = 0, b1 = 0, b2 = 0;

  always #5 clk = ~clk;

  always @(posedge clk) begin   // blocking: one line after the other
    a1 = d;
    a2 = a1;
  end

  always @(posedge clk) begin   // nonblocking: all at once
    b1 <= d;
    b2 <= b1;
  end

  always @(negedge clk)
    $display("t=%2t d=%b | blocking a1=%b a2=%b | nonblocking b1=%b b2=%b", $time, d, a1, a2, b1, b2);

  initial begin
    @(negedge clk) d = 1;
    #29 $finish(0);
  end
endmodule
