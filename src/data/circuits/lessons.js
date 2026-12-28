import { START } from './start.js';
import { BASIC_1 } from './basic-1.js';
import { BASIC_2 } from './basic-2.js';
import { DEEP_1 } from './deep-1.js';
import { DEEP_2 } from './deep-2.js';
import { ADV_1 } from './advanced-1.js';
import { ADV_2 } from './advanced-2.js';

// Reading order; each lesson's `level` decides which list it shows up in.
export const CIRCUIT_LESSONS = [...START, ...BASIC_1, ...BASIC_2, ...DEEP_1, ...DEEP_2, ...ADV_1, ...ADV_2];
