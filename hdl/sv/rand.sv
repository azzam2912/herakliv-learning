class burst;
  rand bit [31:0] addr;
  rand bit [7:0]  len;                  // beats, 4 bytes each
  rand bit        write;

  constraint aligned  { addr[1:0] == 0; }
  constraint size     { len inside {[1:16]}; }
  constraint in_page  { addr[11:0] + len * 4 <= 4096; }   // never crosses 4 KB
  constraint mostly_w { write dist {1 := 3, 0 := 1}; }
endclass

module rand_demo;
  initial begin
    burst b = new();
    int writes = 0, near_edge = 0, bad = 0;
    repeat (400) begin
      if (!b.randomize()) $fatal(1, "no solution");
      writes += int'(b.write);
      if (b.addr[1:0] != 0 || int'(b.addr[11:0]) + b.len * 4 > 4096) bad++;
    end
    $display("400 bursts, %0d illegal", bad);
    $display("writes near 3/4: %s", (writes > 260 && writes < 340) ? "yes" : "no");

    // The corner that random addresses rarely hit: ask for it.
    repeat (50) begin
      if (!b.randomize() with { addr[11:0] + len * 4 == 4096; }) $fatal(1, "no solution");
      near_edge++;
    end
    $display("%0d bursts end exactly on a page edge", near_edge);

    if (!b.randomize() with { len == 0; }) $display("len == 0 contradicts size: randomize() returns 0");
    $finish(0);
  end
endmodule
