module tb_crc;
  logic clk = 0, rst = 1, en = 0, en8 = 0, bit_in;
  logic [7:0] d;
  logic [15:0] slow, fast, state;
  logic [71:0] text = "123456789";
  int period;
  crc_serial one (.clk, .rst, .en, .bit_in, .crc(slow));
  crc_byte eight (.clk, .rst, .en(en8), .d, .crc(fast));
  always #5 clk = ~clk;

  // A shift register with the feedback x^16 + x^14 + x^13 + x^11 + 1, and one with x^16 + x^12 + x^5 + 1.
  function automatic int cycle(input logic [15:0] taps);
    logic [15:0] s;
    s = 16'h0001; cycle = 0;
    do begin s = (s >> 1) ^ (s[0] ? taps : 16'h0); cycle++; end while (s != 16'h0001);
  endfunction

  initial begin
    @(negedge clk); rst = 0; en = 1;
    for (int i = 71; i >= 0; i--) begin bit_in = text[i]; @(negedge clk); end
    en = 0; en8 = 1;
    for (int i = 8; i >= 0; i--) begin d = text[8*i +: 8]; @(negedge clk); end
    en8 = 0;
    $display("CRC of \"123456789\": %h after 72 clocks, %h after 9 clocks", slow, fast);
    $display("LFSR with x^16+x^14+x^13+x^11+1 repeats after %0d steps", cycle(16'hB400));
    $display("LFSR with x^16+x^12+x^5+1       repeats after %0d steps", cycle(16'h8408));
    $finish;
  end
endmodule
