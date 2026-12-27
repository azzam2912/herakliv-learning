// Random reads and writes against a plain array, then the mean time of a few walks through memory.
module one #(parameter WAYS = 2) (input logic clk);
  logic rst, req = 0, we = 0, ack, hit, mem_we;
  logic [31:0] addr = 0, wdata = 0, rdata, ma, mw;
  logic [31:0] memory [4096], plain [4096];
  int wrong = 0;
  cache #(.WAYS(WAYS)) dut (.clk, .rst, .req, .we, .addr, .wdata, .ack, .hit, .rdata, .mem_we, .mem_addr(ma), .mem_wdata(mw), .mem_rdata(memory[ma[13:2]]));
  always_ff @(posedge clk) if (mem_we) memory[ma[13:2]] <= mw;
  task automatic go(input logic w, input int a, output int clocks, output logic first);
    req = 1; we = w; addr = 4 * a; wdata = $urandom; clocks = 1;
    #0.1; while (!ack) begin @(negedge clk); clocks++; #0.1; end
    first = hit;
    if (!w && rdata != plain[a]) wrong++;
    if (w) plain[a] = wdata;
    @(negedge clk) req = 0;
  endtask
  task automatic clear();
    rst = 1; @(negedge clk); @(negedge clk); rst = 0;
    for (int i = 0; i < 4096; i++) begin memory[i] = i; plain[i] = i; end
  endtask
  int c, total, hits, words;
  logic h;
  task automatic report(input string name);
    $display("%0d way%s %-34s hits %5.1f%%  mean time %5.2f", WAYS, WAYS == 1 ? " " : "s", name, 100.0 * hits / words, 1.0 * total / words);
  endtask
  task automatic all();
    clear();
    for (int i = 0; i < 30000; i++) go(1'($urandom), $urandom_range(3) == 0 ? $urandom_range(4095) : $urandom_range(255), c, h);
    $display("%0d way%s 30000 random accesses, %0d wrong", WAYS, WAYS == 1 ? " " : "s", wrong);
    clear(); total = 0; hits = 0; words = 4096;
    for (int i = 0; i < words; i++) begin go(0, i, c, h); total += c; hits += h; end
    report("4096 words in a row");
    clear(); total = 0; hits = 0; words = 4096;                                  // two arrays, one cache size apart
    for (int i = 0; i < words / 2; i++) begin go(0, i, c, h); total += c; hits += h; go(1, 2048 + i, c, h); total += c; hits += h; end
    report("copying 2048 words");
    clear(); total = 0; hits = 0; words = 4096;
    for (int x = 0; x < 64; x++) for (int y = 0; y < 64; y++) begin go(0, 64 * y + x, c, h); total += c; hits += h; end
    report("64 x 64 matrix, down the columns");
  endtask
endmodule

module tb_cache;
  logic clk = 0;
  always #1 clk = ~clk;
  one #(1) direct (.clk);
  one #(2) pair (.clk);
  initial begin direct.all(); pair.all(); $finish; end
endmodule
