module tb_tmds;
  logic clk = 0, rst = 1, show = 0;
  logic [7:0] d, sent, back;
  logic [1:0] ctl = 0;
  logic [9:0] q, last;
  int wrong = 0, most = 0, coded = 0, raw = 0, tally = 0, low = 0, high = 0, n = 0;
  tmds_encoder dut (.*);
  always #5 clk = ~clk;

  function automatic int changes(input logic [9:0] w, input int bits);
    changes = 0;
    for (int i = 1; i < bits; i++) changes += w[i] ^ w[i-1];
  endfunction

  function automatic logic [7:0] decode(input logic [9:0] w);   // what the screen does
    logic [7:0] m;
    m = w[9] ? ~w[7:0] : w[7:0];
    decode[0] = m[0];
    for (int i = 1; i < 8; i++) decode[i] = w[8] ? m[i] ^ m[i-1] : ~(m[i] ^ m[i-1]);
  endfunction

  initial begin
    repeat (2) @(negedge clk); rst = 0; show = 1;
    for (int k = 0; k < 100000; k++) begin
      d = k < 256 ? k : $urandom_range(255);
      @(posedge clk); #1;
      if (decode(q) !== d) wrong++;
      if (changes(q, 8) > most) most = changes(q, 8);
      coded += changes(q, 8); raw += changes({2'b0, d}, 8);
      tally += 2 * $countones(q) - 10;
      if (tally < low) low = tally;
      if (tally > high) high = tally;
    end
    $display("100000 bytes, %0d decoded wrongly", wrong);
    $display("changes inside the 8 data bits: %.2f per byte before, %.2f after, never more than %0d", raw / 1.0e5, coded / 1.0e5, most);
    $display("ones minus zeros sent so far stayed between %0d and %0d", low, high);
    $finish;
  end
endmodule
