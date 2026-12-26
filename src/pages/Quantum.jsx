import { useT } from '../lib/i18n.jsx';
import { QUANTUM_LESSONS } from '../data/quantum/lessons.js';
import { QUANTUM_EXAM_TOPICS } from '../data/quantum/exams.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { AtomIcon, PencilIcon } from '../components/icons.jsx';

export default function QuantumTrack() {
  const { t } = useT();
  return (
    <TrackOverview track="/quantum" lessons={QUANTUM_LESSONS}>
      <LinkCard tone="wine" to="/quantum/exam" mark={<PencilIcon size={22} />} title={t('exam.link')} text={t('exam.linkText', { n: QUANTUM_EXAM_TOPICS.flatMap((g) => g.items).length })} />
      <LinkCard tone="wine" to="/quantum/practice" mark={<AtomIcon size={22} />} title={t('quantum.practice')} text={t('quantum.practiceText')} />
    </TrackOverview>
  );
}
