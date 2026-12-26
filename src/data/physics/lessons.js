// The physics track, in learning order: mechanics first; other courses follow.
import { MOTION } from './mechanics-1.js';
import { CONSERVED } from './mechanics-2.js';
import { TURNING } from './mechanics-3.js';

export const PHYSICS_LESSONS = [...MOTION, ...CONSERVED, ...TURNING];
