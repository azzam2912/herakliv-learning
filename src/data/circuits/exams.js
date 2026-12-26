// All exam problems by topic; locale keys exam.topics.<id>.
import { AC, NETWORKS, TRANSIENTS } from './exams-1.js';
import { DEVICES, LINES, OPAMPS } from './exams-2.js';
import { OLYMPIAD } from './exams-3.js';

export const EXAM_TOPICS = [
  { id: 'networks', items: NETWORKS }, { id: 'transients', items: TRANSIENTS }, { id: 'ac', items: AC },
  { id: 'opamps', items: OPAMPS }, { id: 'devices', items: DEVICES }, { id: 'lines', items: LINES },
  { id: 'olympiad', items: OLYMPIAD },
];
export const EXAMS = EXAM_TOPICS.flatMap((g) => g.items.map((x) => ({ ...x, topic: g.id })));
