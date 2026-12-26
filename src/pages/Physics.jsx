import { useT } from '../lib/i18n.jsx';
import { PHYSICS_LESSONS } from '../data/physics/lessons.js';
import { PHYSICS_EXAM_TOPICS } from '../data/physics/exams.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { PencilIcon, PendulumIcon } from '../components/icons.jsx';

export default function PhysicsTrack() {
  const { t } = useT();
  return (
    <TrackOverview track="/physics" lessons={PHYSICS_LESSONS}>
      <LinkCard tone="forest" to="/physics/exam" mark={<PencilIcon size={22} />} title={t('exam.link')} text={t('exam.linkText', { n: PHYSICS_EXAM_TOPICS.flatMap((g) => g.items).length })} />
      <LinkCard tone="forest" to="/physics/practice" mark={<PendulumIcon size={22} />} title={t('physics.practice')} text={t('physics.practiceText')} />
    </TrackOverview>
  );
}
