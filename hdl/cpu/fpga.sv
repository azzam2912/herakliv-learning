// Wrapper for a size and speed estimate: small memories around the core (writes are clocked, reads are not).
module fpga (input logic clk, rst, output logic [7:0] led);
  logic [31:0] pc, instr, addr, wdata, rdata, rd_data;
  logic we, rd_we;
  logic [4:0] rd;
  logic [31:0] rom [64], ram [64];
  cpu core (.clk, .rst, .pc, .instr, .mem_addr(addr), .mem_wdata(wdata), .mem_we(we),
            .mem_rdata(rdata), .rd_we, .rd, .rd_data);
  initial $readmemh("sum.hex", rom);
  assign instr = rom[pc[7:2]];
  assign rdata = ram[addr[7:2]];
  always_ff @(posedge clk) begin
    if (we) ram[addr[7:2]] <= wdata;
    if (we) led <= wdata[7:0];
  end
endmodule
