// Single-cycle RV32I core. Left out: byte and halfword access, FENCE, ECALL, EBREAK.
module cpu (
  input  logic        clk, rst,
  output logic [31:0] pc,
  input  logic [31:0] instr,
  output logic [31:0] mem_addr, mem_wdata,
  output logic        mem_we,
  input  logic [31:0] mem_rdata,
  output logic        rd_we,            // what this instruction writes, for the checker
  output logic [4:0]  rd,
  output logic [31:0] rd_data
);
  // 1. Decode: cut the instruction into fields.
  wire [6:0] opcode = instr[6:0];
  wire [2:0] f3     = instr[14:12];
  wire       alt    = instr[30];        // SUB instead of ADD, SRA instead of SRL
  assign rd = instr[11:7];

  wire is_lui   = opcode == 7'b0110111, is_auipc = opcode == 7'b0010111;
  wire is_jal   = opcode == 7'b1101111, is_jalr  = opcode == 7'b1100111;
  wire is_br    = opcode == 7'b1100011;
  wire is_load  = opcode == 7'b0000011, is_store = opcode == 7'b0100011;
  wire is_imm   = opcode == 7'b0010011, is_reg   = opcode == 7'b0110011;

  wire [31:0] imm_i = {{20{instr[31]}}, instr[31:20]};
  wire [31:0] imm_s = {{20{instr[31]}}, instr[31:25], instr[11:7]};
  wire [31:0] imm_b = {{20{instr[31]}}, instr[7], instr[30:25], instr[11:8], 1'b0};
  wire [31:0] imm_u = {instr[31:12], 12'b0};
  wire [31:0] imm_j = {{12{instr[31]}}, instr[19:12], instr[20], instr[30:21], 1'b0};

  // 2. Read registers. x0 always reads as zero.
  logic [31:0] regs [32];
  wire [31:0] rs1 = instr[19:15] == 0 ? 32'd0 : regs[instr[19:15]];
  wire [31:0] rs2 = instr[24:20] == 0 ? 32'd0 : regs[instr[24:20]];

  // 3. Execute.
  wire [31:0] b = is_reg ? rs2 : imm_i;
  logic [31:0] alu;
  always_comb
    case (f3)
      3'b000:  alu = (is_reg && alt) ? rs1 - b : rs1 + b;
      3'b001:  alu = rs1 << b[4:0];
      3'b010:  alu = {31'b0, $signed(rs1) < $signed(b)};
      3'b011:  alu = {31'b0, rs1 < b};
      3'b100:  alu = rs1 ^ b;
      3'b101:  alu = alt ? $unsigned($signed(rs1) >>> b[4:0]) : rs1 >> b[4:0];
      3'b110:  alu = rs1 | b;
      default: alu = rs1 & b;
    endcase

  logic cond;
  always_comb
    case (f3[2:1])
      2'b00:   cond = rs1 == rs2;
      2'b10:   cond = $signed(rs1) < $signed(rs2);
      default: cond = rs1 < rs2;
    endcase
  wire taken = is_br && (cond ^ f3[0]); // BNE, BGE and BGEU are the inverse

  // 4. Memory.
  assign mem_addr  = rs1 + (is_store ? imm_s : imm_i);
  assign mem_wdata = rs2;
  assign mem_we    = is_store && !rst;

  // 5. Write back and next PC.
  assign rd_we = !rst && rd != 0 && !is_br && !is_store;
  always_comb
    if (is_lui)                rd_data = imm_u;
    else if (is_auipc)         rd_data = pc + imm_u;
    else if (is_jal || is_jalr) rd_data = pc + 4;
    else if (is_load)          rd_data = mem_rdata;
    else                       rd_data = alu;

  always_ff @(posedge clk) begin
    if (rd_we) regs[rd] <= rd_data;
    if (rst)          pc <= '0;
    else if (is_jal)  pc <= pc + imm_j;
    else if (is_jalr) pc <= (rs1 + imm_i) & ~32'd1;
    else if (taken)   pc <= pc + imm_b;
    else              pc <= pc + 4;
  end
endmodule
