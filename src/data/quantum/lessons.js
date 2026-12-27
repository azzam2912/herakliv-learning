// Quantum track, in reading order: quantum physics, then quantum systems engineering.
import { WAVES_1 } from './waves-1.js';
import { WAVES_2 } from './waves-2.js';
import { FORMAL } from './formal.js';
import { BOUND } from './bound.js';
import { SCATTER } from './scatter.js';
import { QS_QUBITS } from './eng-1.js';
import { QS_CONTROL } from './eng-2.js';
import { QS_NOISE } from './eng-3.js';
import { QS_USES } from './eng-4.js';

export const QUANTUM_LESSONS = [...WAVES_1, ...WAVES_2, ...FORMAL, ...BOUND, ...SCATTER, ...QS_QUBITS, ...QS_CONTROL, ...QS_NOISE, ...QS_USES];
