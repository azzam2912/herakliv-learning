import { useT } from '../lib/i18n.jsx';
import { SIGNAL_LESSONS } from '../data/signals/lessons.js';
import { SIGNAL_EXAM_TOPICS } from '../data/signals/exams.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { LabIcon, PencilIcon } from '../components/icons.jsx';

export default function Signals() {
  const { t } = useT();
  return (
    <TrackOverview track="/signals" lessons={SIGNAL_LESSONS}>
      <LinkCard tone="emerald" to="/signals/exam" mark={<PencilIcon size={22} />} title={t('exam.link')} text={t('exam.linkText', { n: SIGNAL_EXAM_TOPICS.flatMap((g) => g.items).length })} />
      <LinkCard tone="emerald" to="/signals/practice" mark={<LabIcon size={22} />} title={t('signals.practice')} text={t('signals.practiceText')} />
    </TrackOverview>
  );
}
