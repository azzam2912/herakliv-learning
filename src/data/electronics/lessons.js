// The electronics track, in learning order: digital circuits, then semiconductor devices and what they build, then analogue electronics.
import { AMPLIFIERS } from './amplifiers.js';
import { ANALOG_BASICS } from './analog-1.js';
import { ANALOG_STAGES } from './analog-2.js';
import { ANALOG_SYSTEMS } from './analog-3.js';
import { DEVICES } from './devices.js';
import { DIGITAL } from './digital.js';
import { SEMICONDUCTOR } from './semiconductor.js';

export const ELECTRONIC_LESSONS = [...DIGITAL, ...SEMICONDUCTOR, ...DEVICES, ...AMPLIFIERS, ...ANALOG_BASICS, ...ANALOG_STAGES, ...ANALOG_SYSTEMS];
