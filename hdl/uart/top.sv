// iCEBreaker (iCE40 UP5K, 12 MHz): sends "Halo\r\n" once a second.
module top (input logic CLK, output logic TX, output logic LEDG_N);
  localparam logic [47:0] MSG = {8'h0A, 8'h0D, "olaH"};   // byte 0 is at the bottom
  logic [3:0]  boot = '0;               // iCE40 registers start at 0
  logic [23:0] timer;
  logic [2:0]  i;
  logic        ready, sending;
  wire         rst = !(&boot);

  always_ff @(posedge CLK) if (rst) boot <= boot + 1'b1;

  uart_tx u_tx (.clk(CLK), .rst, .valid(sending), .data(MSG[8*i +: 8]), .ready, .tx(TX));
  assign LEDG_N = !timer[23];

  always_ff @(posedge CLK)
    if (rst) begin
      timer <= '0; i <= '0; sending <= 1'b0;
    end else if (timer == 24'd11_999_999) begin
      timer <= '0; i <= '0; sending <= 1'b1;
    end else begin
      timer <= timer + 1'b1;
      if (sending && ready) begin
        if (i == 3'd5) sending <= 1'b0;
        else i <= i + 1'b1;
      end
    end
endmodule
