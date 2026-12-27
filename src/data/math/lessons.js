// The mathematics track, in learning order. Calculus (one variable, then several), then linear algebra, then Python for simulation.
import { DERIVATIVES } from './calc-1.js';
import { USES } from './calc-2.js';
import { INTEGRALS } from './calc-3.js';
import { INFINITE } from './calc-4.js';
import { MULTI_CHANGE, MULTI_SPACE } from './multi-1.js';
import { MULTI_AREA, MULTI_FIELDS } from './multi-2.js';
import { SPACES } from './linear-1.js';
import { ORTHOGONAL } from './linear-2.js';
import { EIGEN } from './linear-3.js';
import { BEYOND } from './linear-4.js';
import { FIRST_ORDER } from './ode-1.js';
import { SECOND_ORDER } from './ode-2.js';
import { SYSTEMS } from './ode-3.js';
import { ANALYTIC } from './complex-1.js';
import { RESIDUES } from './complex-2.js';
import { PROB_COUNTING } from './prob-1.js';
import { PROB_DENSITY } from './prob-2.js';
import { PROB_LONG } from './prob-3.js';
import { ALGO_DATA } from './algo-1.js';
import { ALGO_GRAPH } from './algo-2.js';
import { PYTHON } from './python.js';

export const MATH_LESSONS = [...DERIVATIVES, ...USES, ...INTEGRALS, ...INFINITE, ...MULTI_SPACE, ...MULTI_CHANGE, ...MULTI_AREA, ...MULTI_FIELDS, ...SPACES, ...ORTHOGONAL, ...EIGEN, ...BEYOND, ...FIRST_ORDER, ...SECOND_ORDER, ...SYSTEMS, ...ANALYTIC, ...RESIDUES, ...PROB_COUNTING, ...PROB_DENSITY, ...PROB_LONG, ...PYTHON, ...ALGO_DATA, ...ALGO_GRAPH];
