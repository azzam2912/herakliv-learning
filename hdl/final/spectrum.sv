// 1024 numbers, one read and one write per clock. What is read arrives one clock later.
module ram #(parameter W = 16) (
  input  logic         clk, write,
  input  logic [9:0]   to, from,
  input  logic [W-1:0] d,
  output logic [W-1:0] q
);
  logic [W-1:0] m [0:1023];
  always_ff @(posedge clk) begin
    if (write) m[to] <= d;
    q <= m[from];
  end
endmodule

// The spectrum of the last 1024 samples, computed again after every 512. One multiplier does all of it:
// Hann window, 1024-point FFT, power. Every small job is a slot of 4 clocks and takes 8 from start to end.
module spectrum (
  input  logic               clk, rst, valid,
  input  logic signed [15:0] x,
  output logic               put,                     // height of one column of the picture
  output logic [8:0]         column,
  output logic [7:0]         height
);
  typedef enum logic [1:0] {IDLE, WINDOW, FFT, POWER} op_t;
  op_t op, op1;                                       // of the slot that reads, and of the one before it, which writes
  logic [1:0] t;
  logic [3:0] s;                                      // stage of the FFT
  logic [9:0] j, p, q, p1, q1, low, flip, angle, base;

  // The last 1024 samples, in a ring.
  logic signed [15:0] heard;
  logic [9:0] head, at;
  logic       full, go;
  assign at = base + j;
  ram #(16) ring (.clk, .write(valid), .to(head), .d(x), .from(at), .q(heard));
  always_ff @(posedge clk) begin
    go <= 1'b0;
    if (rst) begin head <= '0; full <= 1'b0; end
    else if (valid) begin
      head <= head + 1'b1;
      if (head == 1023) full <= 1'b1;
      go <= head == 1023 || (full && head == 511);
    end
  end

  // Which slot comes next.
  always_ff @(posedge clk) begin
    if (rst) begin op <= IDLE; op1 <= IDLE; t <= '0; j <= '0; s <= '0; end
    else if (op == IDLE && op1 == IDLE) begin
      t <= '0;
      if (go) begin op <= WINDOW; base <= head; end
    end else begin
      t <= t + 1'b1;
      if (t == 3) begin
        op1 <= op; p1 <= p; q1 <= q;
        j <= j + 1'b1;
        case (op)
          WINDOW: if (j == 1023) begin op <= FFT; j <= '0; s <= '0; end
          FFT:    if (j == 511)  begin s <= s + 1'b1; j <= '0; if (s == 9) op <= POWER; end
          POWER:  if (j == 511)  begin op <= IDLE; j <= '0; end
          default: j <= '0;
        endcase
      end
    end
  end

  // Its two places in memory and its angle, in units of 1/1024 turn.
  assign low  = (10'd1 << s) - 1'b1;
  assign flip = {j[0], j[1], j[2], j[3], j[4], j[5], j[6], j[7], j[8], j[9]};
  always_comb begin
    p = ((j & ~low) << 1) | (j & low);                // j with a 0 pushed in at bit s
    q = p | (10'd1 << s);                             // and with a 1
    angle = (j & low) << (4'd9 - s);
    if (op == POWER) q = j;
    if (op == WINDOW) begin q = flip; angle = j; end
  end

  // Memory: one read and one write per clock.
  logic [31:0] got, sum;
  ram #(32) mem (.clk, .write(t[1] && (op1 == FFT || (op1 == WINDOW && t[0]))),
                 .to(t[0] ? q1 : p1), .d(op1 == FFT ? sum : {sum[31:16], 16'd0}), .from(t == 0 ? q : p), .q(got));

  // Cosine at t = 0, sine at t = 1, from a quarter of a wave with 14 bits behind the point.
  logic signed [15:0] quarter [0:255], entry, w;
  logic [9:0] turn;
  logic       minus, zero;
  initial $readmemh("final/cosine.hex", quarter);
  assign turn = t[0] ? angle - 10'd256 : angle;
  always_ff @(posedge clk) begin
    entry <= quarter[turn[8] ? -turn[7:0] : turn[7:0]];
    minus <= turn[9] ^ turn[8];
    zero  <= turn[8] && turn[7:0] == 0;
  end
  assign w = zero ? 16'sd0 : minus ? -entry : entry;

  // The multiplier: br cos, bi sin, br sin, bi cos. For the power: br br, bi bi.
  logic signed [15:0] ar, ai, br, bi, c, d, in, u, v;
  logic signed [31:0] m;
  logic signed [32:0] half, pr, pi;
  assign in = op == WINDOW ? heard : got[31:16];
  always_comb case (t)
    2'd1:    begin u = in; v = op == POWER ? in : w; end
    2'd2:    begin u = bi; v = op == POWER ? bi : w; end
    2'd3:    begin u = br; v = d; end
    default: begin u = bi; v = c; end
  endcase
  always_ff @(posedge clk) begin
    m <= u * v;
    case (t)
      2'd1: begin br <= in; bi <= op == WINDOW ? 16'sd0 : got[15:0]; c <= w; pi <= half + m; end
      2'd2: begin d <= w; half <= m; end
      2'd3: begin ar <= in; ai <= op == WINDOW ? 16'sd0 : got[15:0]; pr <= half + m; end
      2'd0: half <= -m;
    endcase
  end

  // (a + w b) / 2 at t = 2, (a - w b) / 2 at t = 3. With a = b = x the second one is the Hann window.
  function automatic logic signed [15:0] narrow(input logic signed [34:0] y);  // y / 2^15, halfway goes to even
    logic signed [34:0] near;
    near = (y + 35'sd16384) >>> 15;
    narrow = {near[15:1], near[0] & (y[14:0] != 15'h4000)};
  endfunction
  logic signed [34:0] a14r, a14i, wbr, wbi;
  assign a14r = {{5{ar[15]}}, ar, 14'd0};
  assign a14i = {{5{ai[15]}}, ai, 14'd0};
  assign wbr  = t[0] ? -pr : pr;
  assign wbi  = t[0] ? -pi : pi;
  assign sum  = {narrow(a14r + wbr), narrow(a14i + wbi)};

  // Height = 8 log2(power), with a straight line between the powers of two. The highest 1 is found by
  // halves: is there one in the upper 16 bits? In the upper 8 of what is left? And so on.
  logic [4:0]  top;
  logic [31:0] u0, u1, u2, u3, u4, u5;
  assign u0 = pr[31:0];
  assign top = {|u0[31:16], |u1[31:24], |u2[31:28], |u3[31:30], u4[31]};
  assign u1 = top[4] ? u0 : u0 << 16;
  assign u2 = top[3] ? u1 : u1 << 8;
  assign u3 = top[2] ? u2 : u2 << 4;
  assign u4 = top[1] ? u3 : u3 << 2;
  assign u5 = top[0] ? u4 : u4 << 1;
  always_ff @(posedge clk) begin
    put    <= op1 == POWER && t == 2 && !rst;
    column <= q1[8:0];
    height <= {top, u5[30:28]};
  end
endmodule
