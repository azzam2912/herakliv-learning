// One 32-bit sum, three ways, between registers: what does an FPGA make of each?
module dec_adder #(parameter KIND = 0, W = 32) (
  input  logic clk,
  input  logic [W-1:0] a, b,
  output logic [W-1:0] s
);
  logic [W-1:0] x, y, sum;

  generate
    if (KIND == 0) begin : chain              // the tool uses the dedicated carry wires
      assign sum = x + y;
    end else if (KIND == 1) begin : ripple    // full adders made of ordinary logic
      (* keep *) logic [W:0] c;
      assign c[0] = 1'b0;
      for (genvar i = 0; i < W; i++) begin : bits
        assign sum[i] = x[i] ^ y[i] ^ c[i];
        assign c[i+1] = (x[i] & y[i]) | (c[i] & (x[i] | y[i]));
      end
    end else begin : prefix                   // Kogge-Stone: log2(W) levels of (g, p) pairs
      localparam L = $clog2(W);
      (* keep *) logic [(L+1)*W-1:0] g, p;      // row k holds the pairs of level k
      assign g[W-1:0] = x & y;
      assign p[W-1:0] = x ^ y;
      for (genvar k = 0; k < L; k++) begin : level
        for (genvar i = 0; i < W; i++) begin : bits
          if (i >= (1 << k)) begin : merge
            assign g[(k+1)*W+i] = g[k*W+i] | (p[k*W+i] & g[k*W+i - (1 << k)]);
            assign p[(k+1)*W+i] = p[k*W+i] & p[k*W+i - (1 << k)];
          end else begin : pass
            assign g[(k+1)*W+i] = g[k*W+i];
            assign p[(k+1)*W+i] = p[k*W+i];
          end
        end
      end
      assign sum = p[W-1:0] ^ {g[L*W +: W-1], 1'b0};
    end
  endgenerate

  always_ff @(posedge clk) begin
    x <= a;
    y <= b;
    s <= sum;
  end
endmodule
