// The electronics track, in learning order: digital circuits, then semiconductor devices and what they build, then analogue electronics
// and solid-state circuit design, then nanoelectronics and chip fabrication.
import { AMPLIFIERS } from './amplifiers.js';
import { ANALOG_BASICS } from './analog-1.js';
import { ANALOG_STAGES } from './analog-2.js';
import { ANALOG_SYSTEMS } from './analog-3.js';
import { DEVICES } from './devices.js';
import { DIGITAL } from './digital.js';
import { FAB_CHIP } from './fab-3.js';
import { FAB_FILMS, FAB_PATTERN } from './fab-2.js';
import { FAB_HEAT } from './fab-1.js';
import { NANO_LIMITS } from './nano-3.js';
import { NANO_TRANSPORT } from './nano-2.js';
import { NANO_WAVES } from './nano-1.js';
import { SEMICONDUCTOR } from './semiconductor.js';
import { SOLID_CORE } from './solid-1.js';
import { SOLID_OPAMP } from './solid-2.js';
import { SOLID_SPECIAL } from './solid-3.js';

export const ELECTRONIC_LESSONS = [...DIGITAL, ...SEMICONDUCTOR, ...DEVICES, ...AMPLIFIERS, ...ANALOG_BASICS, ...ANALOG_STAGES, ...ANALOG_SYSTEMS, ...SOLID_CORE, ...SOLID_OPAMP, ...SOLID_SPECIAL, ...NANO_WAVES, ...NANO_TRANSPORT, ...NANO_LIMITS, ...FAB_HEAT, ...FAB_FILMS, ...FAB_PATTERN, ...FAB_CHIP];
