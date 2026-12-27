import { useT } from '../lib/i18n.jsx';
import { CHIP_LESSONS } from '../data/chips/lessons.js';
import { CHIP_EXAM_TOPICS } from '../data/chips/exams.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { LabIcon, PencilIcon } from '../components/icons.jsx';

export default function Chips() {
  const { t } = useT();
  return (
    <TrackOverview track="/chips" lessons={CHIP_LESSONS}>
      <LinkCard tone="gold" to="/chips/exam" mark={<PencilIcon size={22} />} title={t('exam.link')} text={t('exam.linkText', { n: CHIP_EXAM_TOPICS.flatMap((g) => g.items).length })} />
      <LinkCard tone="gold" to="/chips/practice" mark={<LabIcon size={22} />} title={t('chips.practice')} text={t('chips.practiceText')} />
      <LinkCard tone="gold" to="/chips/logic" mark="∧" title={t('chips.logic')} text={t('chips.logicText')} />
    </TrackOverview>
  );
}
