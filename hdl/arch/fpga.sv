// Wrapper for a size and speed estimate: the pipeline with clocked block memories of 256 words.
module fpga_pipe #(parameter BYPASS = 1, PREDICT = 1, LATE = 1) (input logic clk, rst, output logic [7:0] led);
  logic [31:0] ia, id, da, dr, dw;
  logic we;
  logic [31:0] rom [256], ram [256];
  pipe #(.BYPASS(BYPASS), .PREDICT(PREDICT), .LATE(LATE), .MEM(256)) core (.clk, .rst, .i_addr(ia), .i_data(id), .d_addr(da), .d_rdata(dr), .d_we(we), .d_wdata(dw));
  always_ff @(posedge clk) begin
    id <= rom[ia[9:2]];
    dr <= ram[da[9:2]];
    if (we) begin ram[da[9:2]] <= dw; rom[da[9:2]] <= dw; led <= dw[7:0]; end   // writing both keeps the program from being optimised away
  end
endmodule
