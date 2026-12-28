// Quantum track, in reading order: quantum physics 1 and 2, then quantum systems engineering, quantum computing and quantum platforms.
import { AMPLITUDE } from './amplitude.js';
import { WAVES_1 } from './waves-1.js';
import { WAVES_2 } from './waves-2.js';
import { FORMAL } from './formal.js';
import { BOUND } from './bound.js';
import { SCATTER } from './scatter.js';
import { SP_STATES } from './spin-1.js';
import { SP_MOTION } from './spin-2.js';
import { SP_WAVES } from './spin-3.js';
import { SP_TOGETHER } from './spin-4.js';
import { QS_QUBITS } from './eng-1.js';
import { QS_CONTROL } from './eng-2.js';
import { QS_NOISE } from './eng-3.js';
import { QS_USES } from './eng-4.js';
import { QC_BASE } from './comp-1.js';
import { QC_PERIOD } from './comp-2.js';
import { QC_SEARCH } from './comp-3.js';
import { QC_CODES } from './comp-4.js';
import { PK_LIGHT } from './platform-1.js';
import { PK_MACHINE, PK_MATTER } from './platform-2.js';

export const QUANTUM_LESSONS = [...AMPLITUDE, ...WAVES_1, ...WAVES_2, ...FORMAL, ...BOUND, ...SCATTER, ...SP_STATES, ...SP_MOTION, ...SP_WAVES, ...SP_TOGETHER, ...QS_QUBITS, ...QS_CONTROL, ...QS_NOISE, ...QS_USES, ...QC_BASE, ...QC_PERIOD, ...QC_SEARCH, ...QC_CODES, ...PK_LIGHT, ...PK_MATTER, ...PK_MACHINE];
