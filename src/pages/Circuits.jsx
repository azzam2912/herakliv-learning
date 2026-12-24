import { useT } from '../lib/i18n.jsx';
import { CIRCUIT_LESSONS } from '../data/circuits/lessons.js';
import { Page, PageHeader } from '../components/ui.jsx';
import LinkCard from '../components/LinkCard.jsx';
import { LabIcon, PencilIcon } from '../components/icons.jsx';
import LevelPicker from '../components/LevelPicker.jsx';

export default function Circuits() {
  const { t } = useT();
  return (
    <Page>
      <PageHeader eyebrow={t('circuits.eyebrow')} title={t('circuits.title')} lead={t('circuits.lead')} />
      <LevelPicker track="/circuits" lessons={CIRCUIT_LESSONS} />
      <h2 className="font-serif text-[24px] font-medium tracking-tightish text-ink mt-12 mb-4">{t('common.tools')}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <LinkCard tone="navy" to="/circuits/practice" mark={<PencilIcon size={22} />} title={t('circuits.practice')} text={t('circuits.practiceText')} />
        <LinkCard tone="navy" to="/circuits/lab" mark={<LabIcon size={22} />} title={t('circuits.lab')} text={t('circuits.labText')} />
      </div>
    </Page>
  );
}
