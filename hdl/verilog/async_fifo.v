`timescale 1ns/1ps
// Two clocks. Only Gray-coded pointers cross, each through two flip-flops.
module async_fifo #(parameter W = 8, AW = 3) (
  input  wire wclk, wrst, push, input  wire [W-1:0] din,  output reg full,
  input  wire rclk, rrst, pop,  output wire [W-1:0] dout, output reg empty
);
  reg [W-1:0] mem [0:(1<<AW)-1];
  reg [AW:0] wbin, wgray, rbin, rgray;
  reg [AW:0] rg1, rg2, wg1, wg2;                      // synchronisers

  wire [AW:0] wbin_n  = wbin + (push && !full);
  wire [AW:0] wgray_n = wbin_n ^ (wbin_n >> 1);
  wire [AW:0] rbin_n  = rbin + (pop && !empty);
  wire [AW:0] rgray_n = rbin_n ^ (rbin_n >> 1);

  always @(posedge wclk) if (push && !full) mem[wbin[AW-1:0]] <= din;
  assign dout = mem[rbin[AW-1:0]];

  always @(posedge wclk or posedge wrst)
    if (wrst) begin
      {wbin, wgray, rg1, rg2} <= 0;
      full <= 1'b0;
    end else begin
      {rg2, rg1}    <= {rg1, rgray};
      {wbin, wgray} <= {wbin_n, wgray_n};
      full <= (wgray_n == {~rg2[AW:AW-1], rg2[AW-2:0]});
    end

  always @(posedge rclk or posedge rrst)
    if (rrst) begin
      {rbin, rgray, wg1, wg2} <= 0;
      empty <= 1'b1;
    end else begin
      {wg2, wg1}    <= {wg1, wgray};
      {rbin, rgray} <= {rbin_n, rgray_n};
      empty <= (rgray_n == wg2);
    end
endmodule
