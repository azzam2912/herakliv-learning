// A write-back cache: 2 ways, SETS sets, lines of 4 words, least recently used goes out first.
// The processor side asks with req and waits for ack. The memory side moves one word per clock after LATENCY clocks.
module cache #(parameter WAYS = 2, SETS = 16, LATENCY = 20) (
  input  logic clk, rst, req, we, input logic [31:0] addr, wdata, output logic ack, hit, output logic [31:0] rdata,
  output logic mem_we, output logic [31:0] mem_addr, mem_wdata, input logic [31:0] mem_rdata
);
  localparam S = $clog2(SETS);
  typedef enum logic [1:0] {LOOK, WAIT, BACK, FILL} state_t;
  state_t state;
  logic [31:0]     data [WAYS*SETS*4];
  logic [27-S:0]   tag [WAYS*SETS];
  logic            valid [WAYS*SETS], dirty [WAYS*SETS], last [SETS];      // last: the way used most recently
  logic [7:0]      timer;
  logic [1:0]      k;
  wire [S-1:0]     set = addr[4 +: S];
  wire [27-S:0]    want = addr[31:4+S];
  logic            way, found, retry;
  wire  [S:0]      old = {WAYS == 2 && !last[set], set};                    // the line that would have to leave
  wire  [S:0]      line = {way, set};
  always_comb begin
    way = 1'b0; found = valid[{1'b0, set}] && tag[{1'b0, set}] == want;
    if (WAYS == 2 && !found && valid[{1'b1, set}] && tag[{1'b1, set}] == want) begin way = 1'b1; found = 1'b1; end
  end
  assign ack = state == LOOK && req && found;
  assign hit = ack && !retry;
  assign rdata = data[{line, addr[3:2]}];
  assign mem_we = state == BACK;
  assign mem_addr = state == BACK ? {tag[old], set, k, 2'b00} : {want, set, k, 2'b00};
  assign mem_wdata = data[{old, k}];
  always_ff @(posedge clk)
    if (rst) begin
      state <= LOOK; retry <= 1'b0; k <= '0;
      for (int i = 0; i < WAYS * SETS; i++) begin valid[i] <= 1'b0; dirty[i] <= 1'b0; end
      for (int i = 0; i < SETS; i++) last[i] <= 1'b0;
    end
    else case (state)
      LOOK: if (ack) begin
              last[set] <= way; retry <= 1'b0;
              if (we) begin data[{line, addr[3:2]}] <= wdata; dirty[line] <= 1'b1; end
            end
            else if (req) begin state <= WAIT; timer <= 8'(LATENCY - 1); end
      WAIT: if (timer != 0) timer <= timer - 1'b1; else state <= valid[old] && dirty[old] ? BACK : FILL;
      BACK: begin k <= k + 1'b1; if (k == 3) state <= FILL; end
      FILL: begin
              data[{old, k}] <= mem_rdata; k <= k + 1'b1;
              if (k == 3) begin tag[old] <= want; valid[old] <= 1'b1; dirty[old] <= 1'b0; retry <= 1'b1; state <= LOOK; end
            end
    endcase
endmodule
