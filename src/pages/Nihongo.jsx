import { useT } from '../lib/i18n.jsx';
import { useDone } from '../lib/storage.js';
import { NIHONGO_LESSONS } from '../data/nihongo/lessons.js';
import { Page, PageHeader, SectionTitle } from '../components/ui.jsx';
import LinkCard from '../components/LinkCard.jsx';
import { LessonList } from '../components/Lesson.jsx';

export default function Nihongo() {
  const { t } = useT();
  const [done] = useDone();
  const count = NIHONGO_LESSONS.filter((l) => done[`/nihongo/${l.id}`]).length;
  return (
    <Page>
      <PageHeader eyebrow={t('nihongo.eyebrow')} title={t('nihongo.title')} lead={t('nihongo.lead')} />
      <div className="grid gap-4 sm:grid-cols-3 mb-12">
        <LinkCard to="/nihongo/kana" mark="あ" title={t('nihongo.kana')} text={t('nihongo.kanaText')} />
        <LinkCard to="/nihongo/phrases" mark="話" title={t('nihongo.phrases')} text={t('nihongo.phrasesText')} />
        <LinkCard to="/nihongo/words" mark="字" title={t('nihongo.words')} text={t('nihongo.wordsText')} />
      </div>
      <SectionTitle aside={t('common.progress', { done: count, total: NIHONGO_LESSONS.length })}>{t('nihongo.lessons')}</SectionTitle>
      <LessonList track="/nihongo" lessons={NIHONGO_LESSONS} />
    </Page>
  );
}
