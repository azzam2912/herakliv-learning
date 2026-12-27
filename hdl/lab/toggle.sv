// Counts how many wires change per clock: the part of the dynamic power that a designer controls.
module toggle;
  logic clk = 0;
  logic [7:0]  binary = 0, gray = 0, bus = 0, plain = 0;
  logic        invert = 0;
  logic [31:0] held = 0, always_on = 0, d = 0;
  int n_bin = 0, n_gray = 0, n_plain = 0, n_coded = 0, n_held = 0, n_always = 0;
  localparam N = 100000;

  function automatic int ones(input logic [31:0] v);
    ones = 0;
    for (int i = 0; i < 32; i++) ones += v[i];
  endfunction

  initial begin
    for (int n = 1; n <= N; n++) begin
      logic [7:0]  next_bin, next_gray, value;
      logic [31:0] next_d;
      logic        flip, use_it;
      next_bin = n; next_gray = next_bin ^ (next_bin >> 1);
      n_bin  += ones(next_bin ^ binary);  binary = next_bin;
      n_gray += ones(next_gray ^ gray);   gray = next_gray;

      value = $urandom();                                   // bus inversion: never more than half the wires
      n_plain += ones(value ^ plain); plain = value;
      flip = ones(value ^ bus) + invert > 4;                // the ninth wire counts too
      value = flip ? ~value : value;
      n_coded += ones(value ^ bus) + (flip != invert); bus = value; invert = flip;

      next_d = $urandom(); use_it = n % 5 == 0;             // operands that matter one clock in five
      n_always += ones(next_d ^ always_on); always_on = next_d;
      if (use_it) begin n_held += ones(next_d ^ held); held = next_d; end
    end
    $display("changes per clock");
    $display("  8-bit counter, binary          %6.3f", n_bin / real'(N));
    $display("  8-bit counter, Gray            %6.3f", n_gray / real'(N));
    $display("  random byte on 8 wires         %6.3f", n_plain / real'(N));
    $display("  the same, inverted when cheaper%6.3f  (9 wires)", n_coded / real'(N));
    $display("  32 operand wires, always new   %6.3f", n_always / real'(N));
    $display("  32 operand wires, held 4 of 5  %6.3f", n_held / real'(N));
    $finish;
  end
endmodule
