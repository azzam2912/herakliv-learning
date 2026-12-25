module tb_uart_tx;
  localparam int DIV = 8;               // short bits keep the simulation fast
  logic clk = 0, rst = 1, valid = 0, ready, tx;
  logic [7:0] data = 0;
  int errors = 0;
  always #5 clk = ~clk;
  uart_tx #(.DIV(DIV)) dut (.*);

  // An independent receiver: finds the start bit, then samples mid-bit.
  task automatic receive(output logic [7:0] b);
    @(negedge tx);
    repeat (DIV + DIV / 2) @(posedge clk);
    for (int i = 0; i < 8; i++) begin
      b[i] = tx;
      repeat (DIV) @(posedge clk);
    end
    if (tx !== 1'b1) errors++;          // stop bit
  endtask

  initial begin
    logic [7:0] got;
    repeat (2) @(negedge clk);
    rst = 0;
    for (int v = 0; v < 256; v++) begin
      while (!ready) @(negedge clk);
      data = 8'(v); valid = 1;
      fork
        receive(got);
        begin @(negedge clk); valid = 0; end
      join
      if (got !== data) errors++;
    end
    $display("256 bytes sent, %0d errors", errors);
    $finish(0);
  end
endmodule
