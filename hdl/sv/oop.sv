class packet;
  int unsigned id;
  byte         payload[$];
  static int   made = 0;

  function new();
    id = made++;
  endfunction

  virtual function byte checksum();
    checksum = 0;
    foreach (payload[i]) checksum ^= payload[i];
  endfunction
endclass

class bad_packet extends packet;        // error injection by overriding
  virtual function byte checksum();
    return ~super.checksum();
  endfunction
endclass

module oop;
  mailbox #(packet) box = new(2);       // bounded queue between processes

  task automatic producer();
    packet p;
    for (int i = 0; i < 4; i++) begin
      if (i == 2) begin
        bad_packet b = new();
        p = b;                          // a parent handle to a child object
      end else p = new();
      p.payload = '{8'h10, 8'h20, byte'(i)};
      box.put(p);                       // blocks while the box is full
      $display("t=%0t put %0d", $time, p.id);
    end
  endtask

  task automatic consumer();
    packet p;
    repeat (4) begin
      #10 box.get(p);
      $display("t=%0t got %0d checksum %h", $time, p.id, p.checksum());
    end
  endtask

  initial begin
    fork
      producer();
      consumer();
    join
    $display("%0d packets made", packet::made);
    $finish(0);
  end
endmodule
