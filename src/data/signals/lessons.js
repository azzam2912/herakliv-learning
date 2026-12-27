// The signals track, in learning order.
import { TIME } from './time.js';
import { FOURIER } from './fourier.js';
import { APPLIED } from './applied.js';
import { LAPLACE } from './laplace.js';
import { FILTERS } from './filters.js';
import { FFT } from './fft.js';
import { SPECTRUM } from './spectrum.js';
import { CONTROL_MODEL } from './control-1.js';
import { CONTROL_LOOP } from './control-2.js';
import { CONTROL_STATE } from './control-3.js';
import { CONTROL_REAL } from './control-4.js';
import { COMM_SOURCE } from './comm-1.js';
import { COMM_WAVES } from './comm-2.js';
import { COMM_DETECT } from './comm-3.js';
import { COMM_CODES } from './comm-4.js';
import { INFER_GUESS } from './infer-1.js';
import { INFER_NOISE } from './infer-2.js';
import { INFER_FILTER } from './infer-3.js';
import { INFER_DECIDE } from './infer-4.js';

export const SIGNAL_LESSONS = [...TIME, ...FOURIER, ...APPLIED, ...LAPLACE, ...FILTERS, ...FFT, ...SPECTRUM, ...CONTROL_MODEL, ...CONTROL_LOOP, ...CONTROL_STATE, ...CONTROL_REAL, ...COMM_SOURCE, ...COMM_WAVES, ...COMM_DETECT, ...COMM_CODES, ...INFER_GUESS, ...INFER_NOISE, ...INFER_FILTER, ...INFER_DECIDE];
