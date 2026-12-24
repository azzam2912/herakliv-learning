import { useT } from '../lib/i18n.jsx';
import { CIRCUIT_LESSONS } from '../data/circuits/lessons.js';
import { EXAMS } from '../data/circuits/exams.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { LabIcon, PencilIcon } from '../components/icons.jsx';

export default function Circuits() {
  const { t } = useT();
  return (
    <TrackOverview track="/circuits" lessons={CIRCUIT_LESSONS}>
      <LinkCard tone="navy" to="/circuits/exam" mark="∮" title={t('exam.link')} text={t('exam.linkText', { n: EXAMS.length })} />
      <LinkCard tone="navy" to="/circuits/practice" mark={<PencilIcon size={22} />} title={t('circuits.practice')} text={t('circuits.practiceText')} />
      <LinkCard tone="navy" to="/circuits/lab" mark={<LabIcon size={22} />} title={t('circuits.lab')} text={t('circuits.labText')} />
    </TrackOverview>
  );
}
