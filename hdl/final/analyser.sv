// Microphone in, picture out, one clock of 25 MHz.
module analyser (
  input  logic clk, rst, pdm,
  output logic mic,                                   // 3.125 MHz for the microphone
  output logic hsync, vsync, show, bar, line
);
  logic [2:0] n;
  logic valid, put;
  logic signed [15:0] x;
  logic [8:0] column;
  logic [7:0] height;
  always_ff @(posedge clk) n <= rst ? '0 : n + 1'b1;
  assign mic = n[2];
  cic      a (.clk, .rst, .tick(n == 3'd3), .pdm, .valid, .x);
  spectrum b (.clk, .rst, .valid, .x, .put, .column, .height);
  screen   c (.clk, .rst, .put, .column, .height, .hsync, .vsync, .show, .bar, .line);
endmodule
