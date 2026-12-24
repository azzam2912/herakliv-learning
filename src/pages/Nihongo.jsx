import { useT } from '../lib/i18n.jsx';
import { NIHONGO_LESSONS } from '../data/nihongo/lessons.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';

export default function Nihongo() {
  const { t } = useT();
  return (
    <TrackOverview track="/nihongo" lessons={NIHONGO_LESSONS}>
      <LinkCard to="/nihongo/grammar" mark="文" title={t('grammar.link')} text={t('grammar.linkText')} />
      <LinkCard to="/nihongo/jlpt" mark="試" title={t('jlpt.link')} text={t('jlpt.linkText')} />
      <LinkCard to="/nihongo/kana" mark="あ" title={t('nihongo.kana')} text={t('nihongo.kanaText')} />
      <LinkCard to="/nihongo/phrases" mark="話" title={t('nihongo.phrases')} text={t('nihongo.phrasesText')} />
      <LinkCard to="/nihongo/conjugation" mark="活" title={t('conj.link')} text={t('conj.linkText')} />
      <LinkCard to="/nihongo/words" mark="字" title={t('nihongo.words')} text={t('nihongo.wordsText')} />
    </TrackOverview>
  );
}
