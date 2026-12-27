// A five-stage RV32I pipeline with clocked memories: fetch, decode, execute, memory, write back.
// BYPASS = 0: wait until a register is written. BYPASS = 1: take the value from a later stage.
// PREDICT = 0: always fetch pc + 4. PREDICT = 1: a target buffer with two-bit counters.
// LATE = 0: a wrong guess is repaired in the clock that finds it. LATE = 1: one clock later, from a register.
module pipe #(parameter BYPASS = 1, PREDICT = 1, LATE = 0, MEM = 4096) (
  input  logic        clk, rst,
  output logic [31:0] i_addr, input  logic [31:0] i_data,     // data one clock after the address
  output logic [31:0] d_addr, input  logic [31:0] d_rdata,
  output logic        d_we,   output logic [31:0] d_wdata,
  output logic        done, trap,                             // the instruction that commits now
  output logic [31:0] done_pc, done_data, done_addr, done_wdata,
  output logic [4:0]  done_rd, output logic done_store,
  output logic        stalled, flushed
);
  // The instruction in each stage. A stage with valid = 0 holds a bubble.
  logic        f_valid, x_valid, m_valid, w_valid;
  logic [31:0] f_pc, f_guess, x_pc, x_guess, x_i, x_a, x_b, m_pc, m_y, m_b, w_pc, w_y, w_addr, w_wdata;
  logic        m_load, m_store, m_writes, m_bad, w_load, w_store, w_writes, w_bad;
  logic [4:0]  m_rd, w_rd;
  logic [31:0] m_cause, m_tval, w_cause, w_tval;
  logic        m_mret, w_mret, m_csr, w_csr;
  logic [11:0] m_num, w_num;
  logic [31:0] regs [32];

  // --- Fetch. i_addr is where to fetch next; the word arrives together with f_pc. ---
  logic [31:0] redirect_pc, next_guess, held;
  logic        redirect, stall, keep;
  logic [31:0] target [64];                                   // PREDICT: where did this branch go last time?
  logic [23:0] tag [64];
  logic [1:0]  count [64];
  logic [63:0] known;
  wire  [5:0]  g = f_pc[7:2];
  assign next_guess = (PREDICT != 0 && known[g] && tag[g] == f_pc[31:8] && count[g][1]) ? target[g] : f_pc + 4;
  assign i_addr = redirect ? redirect_pc : stall ? f_pc : f_valid ? next_guess : 32'd0;
  always_ff @(posedge clk) begin
    f_valid <= !rst;
    f_pc <= rst ? 32'd0 : i_addr;
  end

  // --- Decode: cut the word, read registers, find out whether to wait. ---
  wire [31:0] i = i_data;
  wire [4:0]  r1 = i[19:15], r2 = i[24:20];
  wire uses1 = !(i[6:0] == 7'h37 || i[6:0] == 7'h17 || i[6:0] == 7'h6f), uses2 = i[6:0] == 7'h33 || i[6:0] == 7'h23 || i[6:0] == 7'h63;
  logic [31:0] a, b, x_y, w_data;
  logic        x_writes, x_load, x_slow, m_slow, wait2;
  wire [4:0]   x_rd = x_i[11:7];
  function automatic logic hits(input logic valid, input logic writes, input logic [4:0] rd, input logic [4:0] r);
    hits = valid && writes && rd == r && r != 0;
  endfunction
  always_comb begin
    a = r1 == 0 ? 32'd0 : regs[r1];
    b = r2 == 0 ? 32'd0 : regs[r2];
    stall = 1'b0;
    if (uses1) begin                                          // the youngest writer wins, so look at it last
      if (hits(w_valid, w_writes, w_rd, r1)) begin a = w_data; if (BYPASS == 0) stall = 1'b1; end
      if (hits(m_valid, m_writes, m_rd, r1)) begin a = m_y;    stall = BYPASS == 0 || m_slow; end
      if (hits(x_valid, x_writes, x_rd, r1)) begin a = x_y;    stall = BYPASS == 0 || x_slow; end
    end
    wait2 = 1'b0;
    if (uses2) begin
      if (hits(w_valid, w_writes, w_rd, r2)) begin b = w_data; if (BYPASS == 0) wait2 = 1'b1; end
      if (hits(m_valid, m_writes, m_rd, r2)) begin b = m_y;    wait2 = BYPASS == 0 || m_slow; end
      if (hits(x_valid, x_writes, x_rd, r2)) begin b = x_y;    wait2 = BYPASS == 0 || x_slow; end
    end
    stall = stall || wait2;
    if (!f_valid || redirect) stall = 1'b0;                   // whatever is here will be thrown away
  end
  always_ff @(posedge clk) begin
    x_valid <= !rst && f_valid && !stall && !redirect;
    x_pc <= f_pc; x_guess <= next_guess; x_i <= i; x_a <= a; x_b <= b;
  end

  // --- Execute: compute, decide branches, notice anything that must trap. ---
  wire [6:0]  op = x_i[6:0];
  wire [2:0]  f3 = x_i[14:12];
  wire [6:0]  f7 = x_i[31:25];
  wire [31:0] imm_i = {{20{x_i[31]}}, x_i[31:20]}, imm_s = {{20{x_i[31]}}, f7, x_i[11:7]};
  wire [31:0] imm_b = {{20{x_i[31]}}, x_i[7], x_i[30:25], x_i[11:8], 1'b0};
  wire [31:0] imm_j = {{12{x_i[31]}}, x_i[19:12], x_i[20], x_i[30:21], 1'b0};
  wire is_reg = op == 7'h33, is_imm = op == 7'h13, is_br = op == 7'h63, is_jal = op == 7'h6f, is_jalr = op == 7'h67;
  wire is_store = op == 7'h23, is_csr = op == 7'h73 && f3 == 1, is_mret = x_i == 32'h30200073;
  wire alt = f7[5] && (is_reg || f3 == 5);
  wire [31:0] y = is_reg ? x_b : imm_i;
  logic [31:0] alu, goes, cause, tval;
  logic        cond, bad;
  wire [31:0]  addr = x_a + (is_store ? imm_s : imm_i);
  assign x_load = op == 7'h03;
  always_comb begin
    case (f3)
      3'd0: alu = alt ? x_a - y : x_a + y;
      3'd1: alu = x_a << y[4:0];
      3'd2: alu = {31'd0, $signed(x_a) < $signed(y)};
      3'd3: alu = {31'd0, x_a < y};
      3'd4: alu = x_a ^ y;
      3'd5: alu = alt ? $unsigned($signed(x_a) >>> y[4:0]) : x_a >> y[4:0];
      3'd6: alu = x_a | y;
      default: alu = x_a & y;
    endcase
    case (f3[2:1])
      2'd0: cond = x_a == x_b;
      2'd2: cond = $signed(x_a) < $signed(x_b);
      default: cond = x_a < x_b;
    endcase
    goes = is_jal ? x_pc + imm_j : is_jalr ? {addr[31:1], 1'b0} : is_br && (cond ^ f3[0]) ? x_pc + imm_b : x_pc + 4;
    x_y = op == 7'h37 ? {x_i[31:12], 12'd0} : op == 7'h17 ? x_pc + {x_i[31:12], 12'd0} : is_jal || is_jalr ? x_pc + 4 : alu;
    // Legal? If not, remember why and let it travel on: only the last stage may act on it.
    bad = 1'b0; cause = 32'd2; tval = x_i;
    case (op)
      7'h33: bad = !(f7 == 0 || f7 == 7'h20 && (f3 == 0 || f3 == 5));
      7'h13: bad = f3 == 1 && f7 != 0 || f3 == 5 && f7 != 0 && f7 != 7'h20;
      7'h37, 7'h17, 7'h6f: ;
      7'h67: bad = f3 != 0;
      7'h63: bad = f3[2:1] == 1;
      7'h03, 7'h23: bad = f3 != 2;
      7'h73: if (x_i == 32'h73) begin bad = 1'b1; cause = 32'd11; tval = 32'd0; end
             else bad = !(is_mret || is_csr && (x_i[31:20] == 12'h305 || x_i[31:22] == 10'h0d0));
      default: bad = 1'b1;
    endcase
    if (!bad && (x_load || is_store) && (addr[1:0] != 0 || addr >= 4 * MEM)) begin bad = 1'b1; cause = (addr[1:0] != 0 ? 32'd4 : 32'd5) + (is_store ? 32'd2 : 32'd0); tval = addr; end
    if (!bad && goes[1:0] != 0) begin bad = 1'b1; cause = 32'd0; tval = goes; end
  end
  assign x_writes = !is_br && !is_store && !is_mret && x_rd != 0;   // bad is left out: it is slow, and whoever reads this is doomed too
  assign x_slow = x_load || is_csr;                           // the result is not here yet
  wire commit_redirect = w_valid && (w_bad || w_mret);        // decided in write back, and stronger than a branch
  logic        m_turn;                                        // LATE: the instruction before this one went the other way
  logic [31:0] m_goes;
  wire squash = LATE != 0 && m_turn;
  wire wrong_way = x_valid && !squash && goes != x_guess;
  always_ff @(posedge clk) begin
    m_turn <= !rst && wrong_way && !commit_redirect;
    m_goes <= goes;
  end
  assign redirect = commit_redirect || (LATE != 0 ? m_turn : wrong_way);
  assign redirect_pc = commit_redirect ? (w_bad ? mtvec : mepc) : LATE != 0 ? m_goes : goes;
  logic        t_valid, t_taken;                              // teach the predictor one clock later, from registers
  logic [31:0] t_pc, t_goes;
  wire  [5:0]  t = t_pc[7:2];
  always_ff @(posedge clk) begin
    t_valid <= !rst && PREDICT != 0 && x_valid && !squash && !commit_redirect && (is_br || is_jal || is_jalr);
    t_taken <= goes != x_pc + 4; t_pc <= x_pc; t_goes <= goes;
    if (rst) known <= '0;
    else if (t_valid) begin
      known[t] <= 1'b1; tag[t] <= t_pc[31:8];
      if (t_taken) target[t] <= t_goes;
      if (!known[t] || tag[t] != t_pc[31:8]) count[t] <= t_taken ? 2'd2 : 2'd1;
      else if (t_taken) count[t] <= count[t] == 3 ? 2'd3 : count[t] + 2'd1;
      else count[t] <= count[t] == 0 ? 2'd0 : count[t] - 2'd1;
    end
  end
  always_ff @(posedge clk) begin
    m_valid <= !rst && x_valid && !squash && !commit_redirect;
    m_pc <= x_pc; m_y <= x_load || is_store ? addr : is_csr ? x_a : x_y; m_b <= x_b; m_rd <= x_rd; m_num <= x_i[31:20];
    m_load <= x_load; m_store <= is_store; m_writes <= x_writes && !bad; m_csr <= is_csr; m_mret <= is_mret; m_bad <= bad; m_cause <= cause; m_tval <= tval;
  end

  // --- Memory: a store happens here, so nothing older may still trap. ---
  assign m_slow = m_load || m_csr;
  assign d_addr = m_y;
  assign d_wdata = m_b;
`ifdef IMPRECISE                                              // a bug on purpose: forget the older instruction
  assign d_we = m_valid && m_store && !m_bad;
`else
  assign d_we = m_valid && m_store && !m_bad && !commit_redirect;
`endif
  always_ff @(posedge clk) begin
    w_valid <= !rst && m_valid && !commit_redirect;
    w_pc <= m_pc; w_y <= m_y; w_rd <= m_rd; w_load <= m_load; w_store <= m_store; w_writes <= m_writes; w_addr <= m_y; w_wdata <= m_b;
    w_csr <= m_csr; w_num <= m_num; w_mret <= m_mret; w_bad <= m_bad; w_cause <= m_cause; w_tval <= m_tval;
  end

  // --- Write back: the commit point. Everything visible to the program changes here, in order. ---
  logic [31:0] mtvec, mepc, mcause, mtval, mscratch, csr;
  always_comb
    case (w_num)
      12'h305: csr = mtvec;
      12'h340: csr = mscratch;
      12'h341: csr = mepc;
      12'h342: csr = mcause;
      default: csr = mtval;
    endcase
  assign w_data = w_load ? d_rdata : w_csr ? csr : w_y;
  always_ff @(posedge clk)
    if (rst) begin mtvec <= '0; mepc <= '0; mcause <= '0; mtval <= '0; mscratch <= '0; end
    else if (w_valid) begin
      if (w_writes) regs[w_rd] <= w_data;
      if (w_bad) begin mepc <= w_pc; mcause <= w_cause; mtval <= w_tval; end
      else if (w_csr)
        case (w_num)
          12'h305: mtvec <= w_y;
          12'h340: mscratch <= w_y;
          12'h341: mepc <= w_y;
          12'h342: mcause <= w_y;
          default: mtval <= w_y;
        endcase
    end
  assign done = w_valid;
  assign trap = w_bad;
  assign done_pc = w_pc;
  assign done_rd = w_writes ? w_rd : 5'd0;
  assign done_data = w_writes ? w_data : 32'd0;
  assign done_store = w_store && !w_bad;
  assign done_addr = w_addr;
  assign done_wdata = w_wdata;
  assign stalled = stall;
  assign flushed = wrong_way && !commit_redirect;
endmodule
