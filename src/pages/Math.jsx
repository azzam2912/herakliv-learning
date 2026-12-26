import { useT } from '../lib/i18n.jsx';
import { MATH_LESSONS } from '../data/math/lessons.js';
import { MATH_EXAM_TOPICS } from '../data/math/exams.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { MatrixIcon, PencilIcon } from '../components/icons.jsx';

export default function MathTrack() {
  const { t } = useT();
  return (
    <TrackOverview track="/math" lessons={MATH_LESSONS}>
      <LinkCard tone="ink" to="/math/exam" mark={<PencilIcon size={22} />} title={t('exam.link')} text={t('exam.linkText', { n: MATH_EXAM_TOPICS.flatMap((g) => g.items).length })} />
      <LinkCard tone="ink" to="/math/practice" mark={<MatrixIcon size={22} />} title={t('math.practice')} text={t('math.practiceText')} />
    </TrackOverview>
  );
}
