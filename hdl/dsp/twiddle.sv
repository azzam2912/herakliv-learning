// w = exp(-2 pi j k / 64) with 14 bits behind the point. Synthesis turns this into a table.
module twiddle (input logic [4:0] k, output logic signed [15:0] wr, wi);
  function automatic logic signed [15:0] near(input real v); near = $rtoi(v * 16384 + (v < 0 ? -0.5 : 0.5)); endfunction
  assign wr = near($cos(6.283185307179586 * k / 64.0));
  assign wi = near(-$sin(6.283185307179586 * k / 64.0));
endmodule
