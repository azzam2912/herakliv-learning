// Two clock gates. The plain AND passes whatever the enable does while the clock is high.
module gate_and (input logic clk, en, output logic gclk);
  assign gclk = clk & en;
endmodule

module gate_latch (input logic clk, en, output logic gclk);
  logic held;
  always_latch if (!clk) held = en;                    // follows only while the clock is low
  assign gclk = clk & held;
endmodule

module tb;
  logic clk = 0, en = 0, g1, g2;
  gate_and   a (.clk, .en, .gclk(g1));
  gate_latch b (.clk, .en, .gclk(g2));
  always #500 clk = ~clk;

  // the enable comes out of logic: after each edge it wobbles a few times and then settles
  logic want, settled = 0;
  always @(posedge clk) begin
    want = $urandom_range(3) == 0;
    for (int k = 0; k < 3; k++) begin #(20 + $urandom_range(80)); en = $urandom_range(1); end
    #30 en = want; settled = want;
  end

  int full = 0, short1 = 0, short2 = 0, n1 = 0, n2 = 0, expect_n = 0;
  time r1, r2;
  always @(posedge clk) if (settled) expect_n++;
  always @(posedge g1) begin r1 = $time; n1++; end
  always @(negedge g1) if ($time > 0 && $time - r1 < 500) short1++;
  always @(posedge g2) begin r2 = $time; n2++; end
  always @(negedge g2) if ($time > 0 && $time - r2 < 500) short2++;
  initial begin
    #10_000_000;
    $display("10000 clocks, enabled in %0d of them", expect_n);
    $display("AND alone:      %0d pulses, %0d of them too short", n1, short1);
    $display("latch and AND:  %0d pulses, %0d of them too short", n2, short2);
    $finish;
  end
endmodule
