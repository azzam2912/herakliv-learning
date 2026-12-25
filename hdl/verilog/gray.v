module gray;
  reg [3:0] b, g, d, prev;
  integer i;
  initial begin
    prev = 4'b1000;                     // code of 15, so the wrap is checked too
    for (i = 0; i < 16; i = i + 1) begin
      b = i;
      g = b ^ (b >> 1);
      d = g ^ prev;                     // 1 where a bit flipped
      $display("%2d  %b  %b  bits changed: %0d", i, b, g, d[0] + d[1] + d[2] + d[3]);
      prev = g;
    end
  end
endmodule
