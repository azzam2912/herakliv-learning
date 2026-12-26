import { useT } from '../lib/i18n.jsx';
import { ELECTRONIC_LESSONS } from '../data/electronics/lessons.js';
import { ELECTRONIC_EXAM_TOPICS } from '../data/electronics/exams.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { InverterIcon, PencilIcon } from '../components/icons.jsx';

export default function ElectronicsTrack() {
  const { t } = useT();
  return (
    <TrackOverview track="/electronics" lessons={ELECTRONIC_LESSONS}>
      <LinkCard tone="midnight" to="/electronics/exam" mark={<PencilIcon size={22} />} title={t('exam.link')} text={t('exam.linkText', { n: ELECTRONIC_EXAM_TOPICS.flatMap((g) => g.items).length })} />
      <LinkCard tone="midnight" to="/electronics/practice" mark={<InverterIcon size={22} />} title={t('electronics.practice')} text={t('electronics.practiceText')} />
    </TrackOverview>
  );
}
