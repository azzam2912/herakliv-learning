// All three adders get the same random numbers and must agree with +.
module tb_adders;
  logic clk = 0;
  logic [31:0] a, b, s0, s1, s2, want;
  int wrong = 0;
  dec_adder #(0) u0 (.clk, .a, .b, .s(s0));
  dec_adder #(1) u1 (.clk, .a, .b, .s(s1));
  dec_adder #(2) u2 (.clk, .a, .b, .s(s2));
  always #5 clk = ~clk;
  initial begin
    for (int n = 0; n < 2000; n++) begin
      a = $urandom(); b = n % 3 ? $urandom() : ~a + (n & 1);   // long carries too
      want = a + b;
      repeat (2) @(posedge clk);
      #1 if (s0 !== want || s1 !== want || s2 !== want) wrong++;
    end
    $display("2000 sums, %0d wrong", wrong);
    $finish;
  end
endmodule
