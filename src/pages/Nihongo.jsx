import { useT } from '../lib/i18n.jsx';
import { NIHONGO_LESSONS } from '../data/nihongo/lessons.js';
import { Page, PageHeader } from '../components/ui.jsx';
import LinkCard from '../components/LinkCard.jsx';
import LevelPicker from '../components/LevelPicker.jsx';

export default function Nihongo() {
  const { t } = useT();
  return (
    <Page>
      <PageHeader eyebrow={t('nihongo.eyebrow')} title={t('nihongo.title')} lead={t('nihongo.lead')} />
      <LevelPicker track="/nihongo" lessons={NIHONGO_LESSONS} />
      <h2 className="font-serif text-[24px] font-medium tracking-tightish text-ink mt-12 mb-4">{t('common.tools')}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <LinkCard to="/nihongo/kana" mark="あ" title={t('nihongo.kana')} text={t('nihongo.kanaText')} />
        <LinkCard to="/nihongo/phrases" mark="話" title={t('nihongo.phrases')} text={t('nihongo.phrasesText')} />
        <LinkCard to="/nihongo/conjugation" mark="活" title={t('conj.link')} text={t('conj.linkText')} />
        <LinkCard to="/nihongo/words" mark="字" title={t('nihongo.words')} text={t('nihongo.wordsText')} />
      </div>
    </Page>
  );
}
