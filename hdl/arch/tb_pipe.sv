// Runs one program on the pipeline and writes down every instruction that commits.
module tb_pipe;
  parameter BYPASS = 1, PREDICT = 1, LATE = 0;
  logic clk = 0, rst = 1, we, done, trap, store, stalled, flushed;
  logic [31:0] ia, id, da, dr, dw, pc, data, addr, wdata, last = 1;
  logic [4:0]  rd;
  logic [31:0] rom [4096], ram [4096];
  string rom_file, ram_file, log_file;
  int log, clocks = 0, count = 0, stalls = 0, flushes = 0;
  pipe #(.BYPASS(BYPASS), .PREDICT(PREDICT), .LATE(LATE)) dut (.clk, .rst, .i_addr(ia), .i_data(id), .d_addr(da), .d_rdata(dr), .d_we(we), .d_wdata(dw),
    .done, .trap, .done_pc(pc), .done_data(data), .done_addr(addr), .done_wdata(wdata), .done_rd(rd), .done_store(store), .stalled, .flushed);
  always #1 clk = ~clk;
  always_ff @(posedge clk) begin
    id <= rom[ia[13:2]];
    dr <= ram[da[13:2]];
    if (we) ram[da[13:2]] <= dw;
  end
  initial begin
    for (int i = 0; i < 4096; i++) begin rom[i] = 32'h13; ram[i] = 0; end
    if (!$value$plusargs("rom=%s", rom_file) || !$value$plusargs("ram=%s", ram_file) || !$value$plusargs("log=%s", log_file)) $fatal;
    $readmemh(rom_file, rom); $readmemh(ram_file, ram);
    log = $fopen(log_file, "w");
    repeat (3) @(negedge clk);
    rst = 0;
    forever begin
      @(negedge clk);
      clocks++; stalls += int'(stalled); flushes += int'(flushed);
      if (done) begin
        if (pc == last || clocks > 1000000) begin $fdisplay(log, "end %0d %0d %0d %0d", clocks, count, stalls, flushes); $fclose(log); $finish; end
        count++; last = pc;
        $fdisplay(log, "%h %0d %h %0d %h %h", pc, rd, data, store, store ? addr : 0, store ? wdata : 0);
      end
    end
  end
endmodule
