# Place and route of the engine; started by chip.sh, which sets T (period in ns), OUT and PDK.
set_thread_count [exec nproc]
set ref $env(PDK)/libs.ref/sky130_fd_sc_hd
set out $env(OUT)
set cell sky130_fd_sc_hd__

read_lef $ref/techlef/${cell}nom.tlef
read_lef $ref/lef/sky130_fd_sc_hd.lef
define_corners slow typical fast
read_liberty -corner slow    $ref/lib/${cell}ss_100C_1v60.lib
read_liberty -corner typical $ref/lib/${cell}tt_025C_1v80.lib
read_liberty -corner fast    $ref/lib/${cell}ff_n40C_1v95.lib
read_verilog $out/cells.v
link_design spectrum

create_clock -name clk -period $env(T) [get_ports clk]
set pins {}
foreach pin [all_inputs] { if {[get_full_name $pin] != "clk"} { lappend pins $pin } }
set_input_delay  [expr 0.2 * $env(T)] -clock clk $pins
set_output_delay [expr 0.2 * $env(T)] -clock clk [all_outputs]
set_driving_cell -lib_cell ${cell}buf_2 $pins
set_load 0.03 [all_outputs]
set_dont_use {*lpflow* *probe* *_16}

# Floor plan: a square, 45% full, with rows, tracks, pins, tap cells and power stripes.
initialize_floorplan -utilization 45 -aspect_ratio 1 -core_space 6 -site unithd
foreach {layer x y} {li1 0.46 0.34 met1 0.34 0.34 met2 0.46 0.46 met3 0.68 0.68 met4 0.92 0.92 met5 3.4 3.4} {
  make_tracks $layer -x_offset [expr $x / 2] -x_pitch $x -y_offset [expr $y / 2] -y_pitch $y
}
tapcell -distance 13 -tapcell_master ${cell}tapvpwrvgnd_1
add_global_connection -net VPWR -pin_pattern {^VPWR$|^VPB$} -power
add_global_connection -net VGND -pin_pattern {^VGND$|^VNB$} -ground
set_voltage_domain -name CORE -power VPWR -ground VGND
define_pdn_grid -name grid -voltage_domains CORE
add_pdn_stripe -grid grid -layer met1 -width 0.48 -followpins
add_pdn_stripe -grid grid -layer met4 -width 1.6 -pitch 50 -offset 12
add_pdn_stripe -grid grid -layer met5 -width 1.6 -pitch 50 -offset 12
add_pdn_connect -grid grid -layers {met1 met4}
add_pdn_connect -grid grid -layers {met4 met5}
global_connect
pdngen

# Placement, with bigger cells and buffers where the wires ask for them.
set_wire_rc -signal -layer met2
set_wire_rc -clock -layer met3
set_routing_layers -signal met1-met5 -clock met3-met5
set_global_routing_layer_adjustment met1 0.6        ;# full of cell pins: plan wires higher up
set_global_routing_layer_adjustment met2 0.4
set_global_routing_layer_adjustment met3-met5 0.2
place_pins -hor_layers met3 -ver_layers met2
global_placement -density 0.6
estimate_parasitics -placement
buffer_ports
repair_design
repair_tie_fanout -separation 0 ${cell}conb_1/HI
repair_tie_fanout -separation 0 ${cell}conb_1/LO
detailed_placement

# Clock tree, then repair setup and hold.
repair_clock_inverters
clock_tree_synthesis -root_buf ${cell}clkbuf_8 -buf_list "${cell}clkbuf_4 ${cell}clkbuf_8" -sink_clustering_enable
set_propagated_clock [all_clocks]
estimate_parasitics -placement
repair_clock_nets
detailed_placement
estimate_parasitics -placement
repair_timing -setup
repair_timing -hold
detailed_placement
check_placement
filler_placement ${cell}fill_*
global_connect

# Routing.
global_route -guide_file $out/route.guide -congestion_iterations 50
write_db $out/placed.odb
detailed_route -bottom_routing_layer met1 -top_routing_layer met5 -output_drc $out/drc.txt -verbose 1
write_def $out/chip.def
write_verilog $out/chip.v

# What the finished wires do to timing and power.
define_process_corner -ext_model_index 0 X
extract_parasitics -ext_model_file $env(PDK)/libs.tech/openlane/rules.openrcx.sky130A.nom.calibre
write_spef $out/chip.spef
foreach corner {slow typical fast} { read_spef -corner $corner $out/chip.spef }
puts "REPORT"
report_design_area
report_cell_usage
report_checks -path_delay max -format full_clock_expanded
foreach corner {slow typical fast} {
  puts "corner $corner"
  report_power -corner $corner
}
report_worst_slack -max
report_worst_slack -min
report_clock_skew
