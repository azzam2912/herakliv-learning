// One specification, two circuits: the greatest common divisor by subtracting, and by halving.
module gcd_subtract (input logic clk, rst, start, input logic [7:0] a, b, output logic done, output logic [7:0] y);
  logic [7:0] x, z;                                    // invariant: gcd(x, z) = gcd(a, b)
  logic busy;
  always_ff @(posedge clk) begin
    done <= 1'b0;
    if (rst) busy <= 1'b0;
    else if (start) begin x <= a; z <= b; busy <= 1'b1; end
    else if (busy) begin
      if (z == 0) begin y <= x; done <= 1'b1; busy <= 1'b0; end
      else if (x < z) begin x <= z; z <= x; end
      else x <= x - z;
    end
  end
endmodule

module gcd_halve (input logic clk, rst, start, input logic [7:0] a, b, output logic done, output logic [7:0] y);
  logic [7:0] x, z;                                    // invariant: gcd(x, z) << twos = gcd(a, b)
  logic [2:0] twos;
  logic busy;
  always_ff @(posedge clk) begin
    done <= 1'b0;
    if (rst) busy <= 1'b0;
    else if (start) begin x <= a; z <= b; twos <= '0; busy <= 1'b1; end
    else if (busy) begin
      if (x == 0 || z == 0 || x == z) begin y <= (x | z) << twos; done <= 1'b1; busy <= 1'b0; end
      else if (!x[0] && !z[0]) begin x <= x >> 1; z <= z >> 1; twos <= twos + 1'b1; end
      else if (!x[0]) x <= x >> 1;
      else if (!z[0]) z <= z >> 1;
      else if (x > z) x <= (x - z) >> 1;               // both odd, so the difference is even
      else z <= (z - x) >> 1;
    end
  end
endmodule

module tb;
  logic clk = 0, rst = 1, start = 0;
  logic [7:0] a = 0, b = 0, y1, y2;
  logic d1, d2;
  gcd_subtract one (.done(d1), .y(y1), .*);
  gcd_halve    two (.done(d2), .y(y2), .*);
  always #1 clk = ~clk;

  function automatic int gcd(int p, int q); while (q != 0) begin int r; r = p % q; p = q; q = r; end return p; endfunction

  int wrong = 0, n, worst1 = 0, worst2 = 0, sum1 = 0, sum2 = 0, t1, t2;
  initial begin
    repeat (2) @(negedge clk); rst = 0;
    for (int i = 0; i < 65536; i++) begin
      {a, b} = i[15:0]; start = 1; @(negedge clk); start = 0; n = 0; t1 = 0; t2 = 0;
      while (t1 == 0 || t2 == 0) begin
        @(negedge clk); n++;
        if (d1) begin t1 = n; if (y1 != gcd(a, b)) wrong++; end
        if (d2) begin t2 = n; if (y2 != gcd(a, b)) wrong++; end
      end
      sum1 += t1; sum2 += t2; if (t1 > worst1) worst1 = t1; if (t2 > worst2) worst2 = t2;
    end
    $display("65536 pairs, wrong answers: %0d", wrong);
    $display("subtracting: mean %0.2f clocks, worst %0d", sum1 / 65536.0, worst1);
    $display("halving:     mean %0.2f clocks, worst %0d", sum2 / 65536.0, worst2);
    $finish;
  end
endmodule
