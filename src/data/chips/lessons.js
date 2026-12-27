// The chip track, in learning order.
import { MAP } from './map.js';
import { DIGITAL } from './digital.js';
import { VERILOG } from './verilog.js';
import { SV } from './sv.js';
import { UVM } from './uvm.js';
import { PROJECT } from './project.js';
import { LAB_BOARD } from './lab-1.js';
import { LAB_IMAGE } from './lab-2.js';

export const CHIP_LESSONS = [...MAP, ...DIGITAL, ...VERILOG, ...SV, ...UVM, ...PROJECT, ...LAB_BOARD, ...LAB_IMAGE];
