// The signals track, in learning order.
import { TIME } from './time.js';
import { FOURIER } from './fourier.js';
import { APPLIED } from './applied.js';
import { LAPLACE } from './laplace.js';
import { FILTERS } from './filters.js';
import { FFT } from './fft.js';
import { SPECTRUM } from './spectrum.js';

export const SIGNAL_LESSONS = [...TIME, ...FOURIER, ...APPLIED, ...LAPLACE, ...FILTERS, ...FFT, ...SPECTRUM];
