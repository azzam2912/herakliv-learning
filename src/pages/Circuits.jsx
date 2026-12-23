import { useT } from '../lib/i18n.jsx';
import { useDone } from '../lib/storage.js';
import { CIRCUIT_LESSONS } from '../data/circuits/lessons.js';
import { Page, PageHeader, SectionTitle } from '../components/ui.jsx';
import LinkCard from '../components/LinkCard.jsx';
import { LabIcon, PencilIcon } from '../components/icons.jsx';
import { LessonList } from '../components/Lesson.jsx';

export default function Circuits() {
  const { t } = useT();
  const [done] = useDone();
  const count = CIRCUIT_LESSONS.filter((l) => done[`/circuits/${l.id}`]).length;
  return (
    <Page>
      <PageHeader eyebrow={t('circuits.eyebrow')} title={t('circuits.title')} lead={t('circuits.lead')} />
      <div className="grid gap-4 sm:grid-cols-2 mb-12">
        <LinkCard tone="navy" to="/circuits/practice" mark={<PencilIcon size={22} />} title={t('circuits.practice')} text={t('circuits.practiceText')} />
        <LinkCard tone="navy" to="/circuits/lab" mark={<LabIcon size={22} />} title={t('circuits.lab')} text={t('circuits.labText')} />
      </div>
      <SectionTitle aside={t('common.progress', { done: count, total: CIRCUIT_LESSONS.length })}>{t('circuits.lessons')}</SectionTitle>
      <LessonList track="/circuits" lessons={CIRCUIT_LESSONS} />
    </Page>
  );
}
