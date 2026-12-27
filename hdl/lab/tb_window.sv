module tb_window;
  localparam W = 8, H = 6;
  logic clk = 0, rst = 1, valid_in = 0, valid_out;
  logic [7:0] pixel, result;
  logic [7:0] img [0:H-1][0:W-1];
  int n = 0, wrong = 0, want, r, c, gaps = 0;
  window_filter #(W) dut (.*);
  always #5 clk = ~clk;

  always @(negedge clk) if (valid_out) begin          // compare with a direct double sum over the picture
    r = n / (W - 2); c = n % (W - 2); want = 0;
    for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) want += img[r+i][c+j] * (i == 1 ? 2 : 1) * (j == 1 ? 2 : 1);
    if (result !== want / 16) wrong++;
    $write("%4d", result);
    if (c == W - 3) $write("\n");
    n++;
  end

  initial begin
    for (int i = 0; i < H; i++) for (int j = 0; j < W; j++) img[i][j] = j < 4 ? 8'd0 : 8'd160;   // a sharp edge
    img[3][1] = 8'd160;                                                                       // and a lone dot
    repeat (2) @(posedge clk); #1 rst = 0;
    for (int i = 0; i < H; i++) for (int j = 0; j < W; j++) begin
      valid_in = 1; pixel = img[i][j]; @(posedge clk); #1;
      if (j == 5) begin valid_in = 0; gaps++; @(posedge clk); #1; end                          // the camera pauses
    end
    valid_in = 0; repeat (3) @(posedge clk);
    $display("%0d results, %0d wrong, %0d pauses in the input", n, wrong, gaps);
    $finish;
  end
endmodule
