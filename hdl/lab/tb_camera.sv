module tb_camera;
  localparam W = 6, H = 4;
  logic pclk = 0, rst = 1, vsync = 0, href = 0, valid;
  logic [7:0] data = 0;
  logic [15:0] pixel;
  logic [9:0] x, y;
  int good [0:H-1];
  camera_in dut (.*);
  always #20 pclk = ~pclk;                       // 25 MHz

  function automatic logic [15:0] scene(input int i, input int j);
    return 16'(i * 4096 + j * 257 + 5);
  endfunction

  always @(negedge pclk) if (valid && pixel === scene(y, x)) good[y]++;

  initial begin
    for (int i = 0; i < H; i++) good[i] = 0;
    repeat (2) @(negedge pclk); rst = 0;
    vsync = 1; repeat (3) @(negedge pclk); vsync = 0; repeat (3) @(negedge pclk);
    for (int i = 0; i < H; i++) begin
      href = 1;
      for (int j = 0; j < W; j++) for (int half = 0; half < 2; half++) begin
        data = half ? scene(i, j) & 255 : scene(i, j) >> 8;
        if (!(i == 1 && j == 2 && half == 1)) @(negedge pclk);   // row 1 loses one byte
      end
      href = 0; repeat (4) @(negedge pclk);
    end
    for (int i = 0; i < H; i++) $display("row %0d: %0d of %0d pixels right", i, good[i], W);
    $finish;
  end
endmodule
