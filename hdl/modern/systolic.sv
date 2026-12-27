// An N x N array of multiply-and-add cells for matrix products. Row i of A enters from the left i clocks late,
// column j of B from the top j clocks late, so a[i][k] and b[k][j] meet in cell (i, j) in clock i + j + k.
module cell_mac #(parameter W = 8, S = 24) (
  input  logic clk, clear,
  input  logic signed [W-1:0] a_in, b_in,
  output logic signed [W-1:0] a_out, b_out,
  output logic signed [S-1:0] sum
);
  always_ff @(posedge clk) begin
    a_out <= a_in;                                         // on to the right
    b_out <= b_in;                                         // on down
    sum   <= sum + a_in * b_in;                            // the result stays here
    if (clear) begin a_out <= '0; b_out <= '0; sum <= '0; end
  end
endmodule

module systolic #(parameter N = 4, W = 8, S = 24) (
  input  logic clk, clear,
  input  logic [N-1:0][W-1:0] left, top,
  output logic [N*N-1:0][S-1:0] sum
);
  logic signed [W-1:0] a [N][N+1], b [N+1][N];
  for (genvar i = 0; i < N; i++) begin : edges
    assign a[i][0] = left[i];
    assign b[0][i] = top[i];
  end
  for (genvar i = 0; i < N; i++) for (genvar j = 0; j < N; j++) begin : cells
    cell_mac #(W, S) c(.clk, .clear, .a_in(a[i][j]), .b_in(b[i][j]), .a_out(a[i][j+1]), .b_out(b[i+1][j]), .sum(sum[i*N+j]));
  end
endmodule

module tb_systolic;
  parameter N = 4, K = 4;                                  // A is N x K, B is K x N
  logic clk = 0, clear = 1;
  logic [N-1:0][7:0] left, top;
  logic signed [7:0] A [N][K], B [K][N];
  logic [N*N-1:0][23:0] sum;
  int want, wrong = 0, last = 0, busy = 0, clocks = 0, i, j;
  always #1 clk = ~clk;
  systolic #(.N(N)) dut(.clk, .clear, .left, .top, .sum);

  initial begin
    for (int round = 0; round < 200; round++) begin
      for (int n = 0; n < N; n++) for (int k = 0; k < K; k++) begin A[n][k] = $urandom; B[k][n] = $urandom; end
      @(negedge clk) clear = 1;
      @(negedge clk) clear = 0;
      for (int t = 0; t < K + 2 * N - 2; t++) begin        // the last pair meets in clock (N-1) + (N-1) + (K-1)
        for (int n = 0; n < N; n++) begin
          left[n] = t >= n && t - n < K ? A[n][t-n] : '0;
          top[n]  = t >= n && t - n < K ? B[t-n][n] : '0;
        end
        @(negedge clk);
      end
      for (int c = 0; c < N * N; c++) begin
        i = c / N; j = c % N; want = 0;
        for (int k = 0; k < K; k++) want += A[i][k] * B[k][j];
        wrong += sum[c] !== 24'(want);
      end
    end
    $display("%0dx%0d cells, A %0dx%0d: %0d clocks per product, %0d%% of the multipliers' time used, %0d of %0d results wrong",
             N, N, N, K, K + 2 * N - 2, 100 * N * N * K / (N * N * (K + 2 * N - 2)), wrong, 200 * N * N);
    $finish;
  end
endmodule
