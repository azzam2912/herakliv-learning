// 64 data bits with 8 check bits: corrects any single wrong bit and notices any two.
// Every column of the check matrix has an odd number of ones, and no two are equal.
package secded_pkg;
  // Data bits get the 56 bytes with 3 ones, then 8 with 5 ones. Check bits, at the top, count only for themselves.
  function automatic logic [575:0] matrix();
    int n = 0;
    for (int c = 0; c < 256; c++) if ($countones(8'(c)) == 3) begin matrix[8*n +: 8] = 8'(c); n++; end
    for (int c = 0; c < 256; c++) if ($countones(8'(c)) == 5 && n < 64) begin matrix[8*n +: 8] = 8'(c); n++; end
    for (int r = 0; r < 8; r++) matrix[8*(64+r) +: 8] = 8'd1 << r;
  endfunction
  localparam logic [575:0] H = matrix();
endpackage

module secded_checks import secded_pkg::*; (input logic [71:0] code, output logic [7:0] sum);
  for (genvar r = 0; r < 8; r++) begin : rows
    logic [71:0] used;
    for (genvar i = 0; i < 72; i++) assign used[i] = code[i] & H[8*i + r];
    assign sum[r] = ^used;                                 // 22 to 29 bits each: a tree of XOR gates, 5 levels deep
  end
endmodule

module secded_encode(input logic [63:0] data, output logic [71:0] code);
  assign code[63:0] = data;
  secded_checks checks(.code({8'd0, data}), .sum(code[71:64]));
endmodule

module secded_decode import secded_pkg::*; (input logic [71:0] code, output logic [63:0] data, output logic fixed, lost);
  logic [7:0] sum;
  logic [71:0] hit;
  secded_checks checks(.code, .sum);
  for (genvar i = 0; i < 72; i++) assign hit[i] = sum == H[8*i +: 8];
  assign data  = code[63:0] ^ hit[63:0];
  assign fixed = |hit;
  assign lost  = |sum && !fixed;                           // two odd columns add up to an even one, which is never a column
endmodule

module tb_secded;
  logic [63:0] data, got;
  logic [71:0] code, noise;
  logic fixed, lost;
  int a, b, c, clean = 0, single = 0, double = 0, triple = 0, bad = 0;

  secded_encode enc(.data, .code);
  secded_decode dec(.code(code ^ noise), .data(got), .fixed, .lost);

  initial begin
    repeat (5) begin
      data = {$urandom, $urandom};
      noise = '0; #1;
      clean += got === data && !fixed && !lost;
      for (int i = 0; i < 72; i++) begin
        noise = 72'd1 << i; #1;
        single += got === data && fixed;
        for (int j = i + 1; j < 72; j++) begin
          noise = 72'd1 << i | 72'd1 << j; #1;
          double += lost && !fixed;
        end
      end
      repeat (2000) begin                                  // three wrong bits: beyond the promise
        a = $urandom_range(71); b = $urandom_range(71); c = $urandom_range(71);
        if (a != b && b != c && a != c) begin
          noise = 72'd1 << a | 72'd1 << b | 72'd1 << c; #1;
          triple++;
          bad += fixed && got !== data;
        end
      end
    end
    $display("no error:     %0d of 5 words come back", clean);
    $display("one bit:      %0d of %0d corrected", single, 5 * 72);
    $display("two bits:     %0d of %0d noticed", double, 5 * 72 * 71 / 2);
    $display("three bits:   %0d of %0d \"corrected\" into a wrong word", bad, triple);
    $finish;
  end
endmodule
