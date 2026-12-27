# Runs the examples from the chip lessons: make adder4, make uvm, make all ...
# Verilog parts need Icarus Verilog. SystemVerilog and UVM parts need Verilator 5 (a recent
# build), z3 for randomize(), and the UVM sources: git clone https://github.com/verilator/uvm
VERILATOR ?= verilator
UVM_HOME  ?= ../../uvm
OUT       ?= build

IV  = @mkdir -p $(OUT) && iverilog -g2012 -o $(OUT)/$@ $^ && vvp $(OUT)/$@
VL  = @mkdir -p $(OUT) && $(VERILATOR) --binary --assert -Wno-fatal -Wno-WIDTH -Wno-TIMESCALEMOD \
      --Mdir $(OUT)/$@ -o sim $(1) $^ > $(OUT)/$@.log 2>&1 && $(OUT)/$@/sim $(2) | grep -v '^- '
UVM = +incdir+$(UVM_HOME)/src +define+UVM_NO_DPI -CFLAGS -O0 -j 0 $(UVM_HOME)/src/uvm_pkg.sv

FM  = @mkdir -p $(OUT) && OUT=$(OUT) formal/run.sh $@

.PHONY: icarus verilator all clean
icarus: adder4 race seqdet gray sync_fifo async_fifo uart cpu_sum adders spi tmds crc window camera toggle fixed fir iir cordic radio fft_memory fft_pipeline gcd skid gate order axi analyser booth cache secded systolic
verilator: types oop rand cover sva sva_bug cpu_random hello uvm uvm_bug
formal_all: formal formal_bug formal_guess formal_proof
all: icarus verilator formal_all
.PHONY: adder4 race seqdet gray sync_fifo async_fifo uart cpu_sum adders spi tmds crc window camera toggle dram fpga fixed fir iir cordic radio fft_memory fft_pipeline fft_check fft_check_bug gcd skid gate order axi map sta noc place corner analyser budget spectrum_check rules mutants analyser_fpga chip booth serial cache predict msi msi_bug msi_overtake litmus tlb pipe_random pipe_cpi pipe_trap pipe_fpga iron micro collide tomasulo ooo_random ooo_speed stack alias locks bus modulo vector secded systolic flow gates moore sched sem sorter bits loops pointers layout heap encode calls compiled compiled_show types oop rand cover sva sva_bug cpu_random hello uvm uvm_bug formal_all formal formal_bug formal_guess formal_proof cocotb

adder4: verilog/adder4.v verilog/tb_adder4.v
	$(IV)
race: verilog/race.v
	$(IV)
seqdet: verilog/seqdet.v verilog/tb_seqdet.v
	$(IV)
gray: verilog/gray.v
	$(IV)
sync_fifo: verilog/sync_fifo.v verilog/tb_sync_fifo.v
	$(IV)
async_fifo: verilog/async_fifo.v verilog/tb_async_fifo.v
	$(IV)
uart: uart/uart_tx.sv uart/tb_uart_tx.sv
	$(IV)
cpu_sum: cpu/cpu.sv cpu/tb_sum.sv
	@mkdir -p $(OUT) && iverilog -g2012 -o $(OUT)/$@ $^ 2>/dev/null && vvp $(OUT)/$@

# The digital systems lab
adders: lab/adders.sv lab/tb_adders.sv
	$(IV)
spi: lab/spi.sv lab/tb_spi.sv
	$(IV)
tmds: lab/tmds.sv lab/tb_tmds.sv
	$(IV)
crc: lab/crc.sv lab/tb_crc.sv
	$(IV)
window: lab/window.sv lab/tb_window.sv
	$(IV)
camera: lab/camera.sv lab/tb_camera.sv
	$(IV)
toggle: lab/toggle.sv
	$(IV)
dram: lab/dram.py
	@python3 lab/dram.py
# Needs Yosys and nextpnr-ice40.
fpga: lab/adders.sv
	@lab/fpga.sh $(OUT)

# Signal processing in hardware
fixed: dsp/fixed.sv
	$(IV)
fir: dsp/fir.sv
	$(IV)
iir: dsp/iir.sv
	$(IV)
cordic: dsp/cordic.sv
	$(IV)
radio: dsp/radio.sv
	$(IV)
fft_memory: dsp/butterfly.sv dsp/twiddle.sv dsp/fft_memory.sv dsp/tb_fft_memory.sv
	$(IV)
fft_pipeline: dsp/butterfly.sv dsp/twiddle.sv dsp/fft_pipeline.sv dsp/tb_fft_pipeline.sv
	$(IV)

types: sv/types.sv
	$(call VL,--top-module tb_types)
oop: sv/oop.sv
	$(call VL)
rand: sv/rand.sv
	$(call VL)
cover: sv/fifo.sv sv/cover.sv
	$(call VL,--coverage --top-module cover_demo)
sva: sv/fifo.sv sv/sva.sv
	$(call VL,--top-module sva_demo)
sva_bug: sv/fifo.sv sv/sva.sv
	$(call VL,+define+BUG --top-module sva_demo)
cpu_random: cpu/cpu.sv cpu/tb_random.sv
	$(call VL,--top-module tb_random)

# Formal parts need Yosys (with yosys-smtbmc) and z3.
formal:
	$(FM) "" "-t 12"
formal_bug:
	$(FM) -DBUG "-t 12"
formal_guess:
	$(FM) "" "-i -t 12"
formal_proof:
	$(FM) -DINVARIANT "-i -t 12"

# Needs Icarus and: pip install cocotb. The seed is fixed so that the output repeats.
cocotb:
	@mkdir -p $(OUT) && PYTHONPATH=cocotb COCOTB_RANDOM_SEED=1 COCOTB_LOG_LEVEL=WARNING \
	  COCOTB_RESULTS_FILE=$(OUT)/cocotb.xml $(MAKE) -s -f $$(cocotb-config --makefiles)/Makefile.sim \
	  SIM=icarus SIM_BUILD=$(OUT)/cocotb TOPLEVEL_LANG=verilog VERILOG_SOURCES=$(CURDIR)/verilog/sync_fifo.v \
	  COCOTB_TOPLEVEL=sync_fifo COCOTB_TEST_MODULES=test_fifo | grep -E 'words read|FAIL'

# The same tool on the pipelined FFT, once as it is and once with bits cut off instead of rounded.
FFT_TEST = @mkdir -p $(OUT) && PYTHONPATH=cocotb COCOTB_RANDOM_SEED=1 COCOTB_LOG_LEVEL=WARNING \
	  COCOTB_RESULTS_FILE=$(OUT)/$@.xml COMPILE_ARGS="$(1)" $(MAKE) -s -f $$(cocotb-config --makefiles)/Makefile.sim \
	  SIM=icarus SIM_BUILD=$(OUT)/$@ TOPLEVEL_LANG=verilog \
	  VERILOG_SOURCES="$(CURDIR)/dsp/butterfly.sv $(CURDIR)/dsp/twiddle.sv $(CURDIR)/dsp/fft_pipeline.sv" \
	  COCOTB_TOPLEVEL=fft_pipeline COCOTB_TEST_MODULES=test_fft | grep -E '^(input|impulse|tone|random)|FAIL'
fft_check:
	$(call FFT_TEST,)
fft_check_bug:
	$(call FFT_TEST,-DBUG)

hello: uvm/hello.sv
	$(call VL,$(UVM) --top-module hello,+UVM_NO_RELNOTES)
uvm: sv/fifo.sv uvm/fifo_if.sv uvm/tb_top.sv
	$(call VL,$(UVM) +incdir+uvm --top-module tb_top,+UVM_TESTNAME=fifo_test +UVM_NO_RELNOTES)
uvm_bug: sv/fifo.sv uvm/fifo_if.sv uvm/tb_top.sv
	$(call VL,$(UVM) +incdir+uvm +define+BUG --top-module tb_top,+UVM_TESTNAME=fifo_test +UVM_NO_RELNOTES)

clean:
	rm -rf $(OUT) coverage.dat

# Complex digital systems
gcd: soc/gcd.sv
	$(IV)
skid: soc/skid.sv
	$(IV)
gate: soc/gate.sv
	$(IV)
order: soc/order.sv
	$(IV)
axi: soc/axi.sv
	$(IV)
map: soc/map.py
	@python3 $<
sta: soc/sta.py
	@python3 $<
noc: soc/noc.py
	@python3 $<
place: soc/place.py
	@python3 $<
corner: soc/corner.py
	@python3 $<

# The final project: a spectrum analyser from microphone to screen
analyser: final/cic.sv final/spectrum.sv final/screen.sv final/analyser.sv final/tb_analyser.sv
	$(IV)
budget: final/model.py
	@python3 $< budget
spectrum_check: final/spectrum.sv final/tb_spectrum.sv
	@mkdir -p $(OUT) && iverilog -g2012 -o $(OUT)/$@ $^ && python3 final/check.py $(OUT)/$@
rules: final/spectrum.sv final/rules.sv final/tb_rules.sv
	$(call VL,--top-module tb_rules)
mutants:
	@mkdir -p $(OUT)/mutants && python3 final/mutants.py $(OUT)/mutants
analyser_fpga:
	@final/fpga.sh $(OUT)
# Needs the SKY130 process files and OpenROAD: make chip PDK=<folder sky130A> OPENROAD=<program>
chip:
	@final/chip.sh 20 $(OUT)/chip && python3 final/report.py $(OUT)/chip && final/gates.sh $(OUT)/chip

# Constructive computer architecture
booth: arch/mul.sv
	$(IV)
cache: arch/cache.sv arch/tb_cache.sv
	$(IV)
serial: arch/rules.py
	@python3 $<
predict: arch/predict.py
	@python3 $<
msi: arch/msi.py
	@python3 $<
msi_bug: arch/msi.py
	@python3 $< bug
msi_overtake: arch/msi.py
	@python3 $< overtake
litmus: arch/litmus.py
	@python3 $<
tlb: arch/tlb.py
	@python3 $<
pipe_random:
	@python3 arch/run.py noisy $(OUT)/pipe_random
pipe_cpi:
	@python3 arch/run.py table $(OUT)/pipe_cpi
pipe_trap:
	@python3 arch/run.py emulate $(OUT)/pipe_trap
# Needs Yosys and nextpnr-ice40; takes some minutes.
pipe_fpga:
	@arch/fpga.sh $(OUT)

# Advanced computer architecture
iron micro collide tomasulo stack alias locks bus modulo vector flow:
	@python3 modern/$@.py
ooo_random:
	@python3 modern/ooo.py noisy
ooo_speed:
	@python3 modern/ooo.py table
secded: modern/secded.sv
	$(IV)
systolic: modern/systolic.sv
	@mkdir -p $(OUT) && for p in "4 4" "4 64" "8 8" "8 256"; do set -- $$p; iverilog -g2012 -P tb_systolic.N=$$1 -P tb_systolic.K=$$2 -s tb_systolic -o $(OUT)/$@ $< && vvp $(OUT)/$@; done

# Computation structures
gates moore sched sem sorter:
	@python3 struct/$@.py

# C and assembly: gcc for the first five; compiled needs clang and lld with a RISC-V back end
bits loops pointers layout heap: %: c/%.c
	@mkdir -p $(OUT) && $(CC) -std=c11 -O1 -o $(OUT)/c_$@ $< 2>/dev/null && $(OUT)/c_$@
encode calls compiled:
	@python3 c/$@.py
compiled_show:
	@python3 c/compiled.py show
