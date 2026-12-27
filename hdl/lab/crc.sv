// CRC-16 (x^16 + x^12 + x^5 + 1) one bit per clock, and the same register moved eight bits per clock.
module crc_serial (input logic clk, rst, en, bit_in, output logic [15:0] crc);
  logic top;
  assign top = crc[15] ^ bit_in;
  always_ff @(posedge clk)
    if (rst) crc <= 16'hFFFF;
    else if (en) crc <= {crc[14:0], 1'b0} ^ (top ? 16'h1021 : 16'h0000);
endmodule

module crc_byte (input logic clk, rst, en, input logic [7:0] d, output logic [15:0] crc);
  // The loop is unrolled into gates: every new bit is an XOR of some old bits and data bits.
  function automatic logic [15:0] advance(input logic [15:0] c, input logic [7:0] x);
    for (int i = 7; i >= 0; i--) c = {c[14:0], 1'b0} ^ (c[15] ^ x[i] ? 16'h1021 : 16'h0000);
    return c;
  endfunction
  always_ff @(posedge clk)
    if (rst) crc <= 16'hFFFF;
    else if (en) crc <= advance(crc, d);
endmodule
