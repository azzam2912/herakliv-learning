// The electronics track, in learning order: digital circuits, then semiconductor devices and what they build.
import { AMPLIFIERS } from './amplifiers.js';
import { DEVICES } from './devices.js';
import { DIGITAL } from './digital.js';
import { SEMICONDUCTOR } from './semiconductor.js';

export const ELECTRONIC_LESSONS = [...DIGITAL, ...SEMICONDUCTOR, ...DEVICES, ...AMPLIFIERS];
