// The mathematics track, in learning order. Calculus, then linear algebra.
import { DERIVATIVES } from './calc-1.js';
import { USES } from './calc-2.js';
import { INTEGRALS } from './calc-3.js';
import { INFINITE } from './calc-4.js';
import { SPACES } from './linear-1.js';
import { ORTHOGONAL } from './linear-2.js';
import { EIGEN } from './linear-3.js';
import { BEYOND } from './linear-4.js';

export const MATH_LESSONS = [...DERIVATIVES, ...USES, ...INTEGRALS, ...INFINITE, ...SPACES, ...ORTHOGONAL, ...EIGEN, ...BEYOND];
