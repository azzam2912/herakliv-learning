// Random instructions, checked one by one against a reference model.
module tb_random;
  logic clk = 0, rst = 1, we, rd_we;
  logic [31:0] pc, instr, addr, wdata, rdata, rd_data;
  logic [4:0]  rd;
  always #5 clk = ~clk;
  cpu dut (.clk, .rst, .pc, .instr, .mem_addr(addr), .mem_wdata(wdata), .mem_we(we),
           .mem_rdata(rdata), .rd_we, .rd, .rd_data);

  // The model: written from the ISA manual, not from the RTL.
  int unsigned x [32], m_pc;
  int unsigned ram [64];
  assign rdata = ram[addr[7:2]];

  int errors = 0, seen [string];
  string name;
  int unsigned r1, r2, want, next, ea;
  int simm;
  bit writes, stores;

  function automatic logic [31:0] rnd_instr();
    logic [4:0] d = 5'($urandom_range(7)), s1 = 5'($urandom_range(7)), s2 = 5'($urandom_range(7));
    logic [11:0] imm = 12'($urandom);
    logic [2:0] f3 = 3'($urandom);
    logic a = 1'($urandom);
    case ($urandom_range(9))
      0, 1, 2: return {1'b0, a && (f3 == 0 || f3 == 5), 5'b0, s2, s1, f3, d, 7'h33};
      3, 4: begin
        if (f3 == 1) imm[11:5] = 0;
        if (f3 == 5) imm[11:5] = {1'b0, a, 5'b0};
        return {imm, s1, f3, d, 7'h13};
      end
      5: return {20'($urandom), d, a ? 7'h37 : 7'h17};
      6: return {imm, 5'd0, 3'd2, d, 7'h03};               // lw  d, imm(x0)
      7: return {imm[11:5], s2, 5'd0, 3'd2, imm[4:0], 7'h23};
      8: begin
        if (f3[2:1] == 1) f3[1] = 0;
        return {imm[11:5], s2, s1, f3, imm[4:1], 1'b0, 7'h63};
      end
      default: return a ? {imm, 8'b0, d, 7'h6f} : {imm, s1, 3'd0, d, 7'h67};
    endcase
  endfunction

  task automatic model(logic [31:0] i);
    int s1, s2, b;
    r1 = x[i[19:15]]; r2 = x[i[24:20]]; s1 = r1;
    simm = $signed(i) >>> 20;
    next = m_pc + 4; writes = 1; stores = 0; want = 0;
    case (i[6:0])
      7'h37: begin name = "lui";   want = i & 32'hfffff000; end
      7'h17: begin name = "auipc"; want = m_pc + (i & 32'hfffff000); end
      7'h6f: begin name = "jal";   want = m_pc + 4;
        next = m_pc + {{12{i[31]}}, i[19:12], i[20], i[30:21], 1'b0}; end
      7'h67: begin name = "jalr";  want = m_pc + 4; next = (r1 + simm) & 32'hfffffffe; end
      7'h03: begin name = "lw";    ea = r1 + simm; want = ram[ea[7:2]]; end
      7'h23: begin name = "sw";    writes = 0; stores = 1; simm = $signed({i[31:25], i[11:7]}); ea = r1 + simm; end
      7'h63: begin
        bit t; writes = 0; s2 = r2;
        case (i[14:12])
          0: begin name = "beq";  t = r1 == r2; end
          1: begin name = "bne";  t = r1 != r2; end
          4: begin name = "blt";  t = s1 <  s2; end
          5: begin name = "bge";  t = s1 >= s2; end
          6: begin name = "bltu"; t = r1 <  r2; end
          default: begin name = "bgeu"; t = r1 >= r2; end
        endcase
        if (t) next = m_pc + {{20{i[31]}}, i[7], i[30:25], i[11:8], 1'b0};
      end
      default: begin
        b = i[5] ? r2 : simm;
        case (i[14:12])
          0: if (i[5] && i[30]) begin name = "sub"; want = r1 - b; end
             else begin name = i[5] ? "add" : "addi"; want = r1 + b; end
          1: begin name = i[5] ? "sll"  : "slli";  want = r1 << (b & 31); end
          2: begin name = i[5] ? "slt"  : "slti";  want = s1 < b ? 1 : 0; end
          3: begin name = i[5] ? "sltu" : "sltiu"; want = r1 < unsigned'(b) ? 1 : 0; end
          4: begin name = i[5] ? "xor"  : "xori";  want = r1 ^ b; end
          5: if (i[30]) begin name = i[5] ? "sra" : "srai"; want = s1 >>> (b & 31); end
             else begin name = i[5] ? "srl" : "srli"; want = r1 >> (b & 31); end
          6: begin name = i[5] ? "or"  : "ori";  want = r1 | b; end
          default: begin name = i[5] ? "and" : "andi"; want = r1 & b; end
        endcase
      end
    endcase
    if (i[11:7] == 0) writes = 0;
  endtask

  initial begin
    foreach (x[i]) x[i] = 0;
    foreach (ram[i]) ram[i] = $urandom;
    m_pc = 0;
    // Registers power up unknown, so load x1..x7 first.
    @(negedge clk) rst = 0;
    for (int n = 0; n < 200000; n++) begin
      instr = n < 7 ? {12'($urandom), 5'd0, 3'd0, 5'(n + 1), 7'h13} : rnd_instr();
      model(instr);
      seen[name]++;
      #1;
      if (pc != m_pc || rd_we != writes || (writes && (rd != instr[11:7] || rd_data != want))
          || we != stores || (stores && (addr != ea || wdata != r2))) begin
        errors++;
        if (errors <= 3) $display("FAIL #%0d %s %h: got %h, want %h", n, name, instr, rd_data, want);
      end
      if (stores) ram[ea[7:2]] = r2;
      if (writes) x[instr[11:7]] = want;
      m_pc = next;
      @(negedge clk);
    end
    $display("200000 random instructions, %0d kinds, %0d errors", seen.num(), errors);
    $finish(0);
  end
endmodule
