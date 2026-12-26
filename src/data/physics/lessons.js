// The physics track, in learning order: mechanics, then electricity and magnetism.
import { MOTION } from './mechanics-1.js';
import { CONSERVED } from './mechanics-2.js';
import { TURNING } from './mechanics-3.js';
import { CHARGES } from './electric-1.js';
import { MATTER } from './electric-2.js';
import { MAGNETS } from './magnetic.js';
import { WAVES } from './maxwell.js';

export const PHYSICS_LESSONS = [...MOTION, ...CONSERVED, ...TURNING, ...CHARGES, ...MATTER, ...MAGNETS, ...WAVES];
