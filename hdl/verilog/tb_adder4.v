module tb_adder4;
  reg  [3:0] a, b;
  reg        cin;
  wire [3:0] sum;
  wire       cout;
  integer i, errors = 0;

  adder4 dut (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));

  initial begin
    for (i = 0; i < 512; i = i + 1) begin
      {a, b, cin} = i[8:0];
      #1;                                   // let the logic settle
      if ({cout, sum} !== a + b + cin) begin
        errors = errors + 1;
        $display("FAIL %0d + %0d + %0d = %0d", a, b, cin, {cout, sum});
      end
    end
    $display("512 cases, %0d errors", errors);
    $finish(0);
  end
endmodule
