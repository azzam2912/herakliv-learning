// The chip track, in learning order.
import { MAP } from './map.js';
import { DIGITAL } from './digital.js';
import { VERILOG } from './verilog.js';
import { SV } from './sv.js';
import { UVM } from './uvm.js';
import { PROJECT } from './project.js';
import { C_LANGUAGE } from './c-1.js';
import { C_MACHINE } from './c-2.js';
import { STRUCT_LOGIC } from './struct-1.js';
import { STRUCT_SYSTEM } from './struct-2.js';
import { LAB_BOARD } from './lab-1.js';
import { LAB_IMAGE } from './lab-2.js';
import { HARD_NUMBERS } from './dsp-1.js';
import { HARD_ENGINES } from './dsp-2.js';
import { SOC_FLOW } from './soc-1.js';
import { SOC_BUILD } from './soc-2.js';
import { FINAL } from './final.js';
import { ARCH_PIPE } from './arch-1.js';
import { ARCH_MEMORY } from './arch-2.js';
import { MODERN_RUN } from './modern-1.js';
import { MODERN_WIDE } from './modern-2.js';
import { MODERN_DATA } from './modern-3.js';
import { MODERN_REST } from './modern-4.js';

export const CHIP_LESSONS = [...MAP, ...DIGITAL, ...VERILOG, ...SV, ...UVM, ...PROJECT, ...C_LANGUAGE, ...C_MACHINE, ...STRUCT_LOGIC, ...STRUCT_SYSTEM, ...LAB_BOARD, ...LAB_IMAGE, ...HARD_NUMBERS, ...HARD_ENGINES, ...SOC_FLOW, ...SOC_BUILD, ...FINAL, ...ARCH_PIPE, ...ARCH_MEMORY, ...MODERN_RUN, ...MODERN_WIDE, ...MODERN_DATA, ...MODERN_REST];
