import { useT } from '../lib/i18n.jsx';
import { CHIP_LESSONS } from '../data/chips/lessons.js';
import LinkCard from '../components/LinkCard.jsx';
import TrackOverview from '../components/TrackOverview.jsx';
import { PencilIcon } from '../components/icons.jsx';

export default function Chips() {
  const { t } = useT();
  return (
    <TrackOverview track="/chips" lessons={CHIP_LESSONS}>
      <LinkCard tone="gold" to="/chips/practice" mark={<PencilIcon size={22} />} title={t('chips.practice')} text={t('chips.practiceText')} />
      <LinkCard tone="gold" to="/chips/logic" mark="∧" title={t('chips.logic')} text={t('chips.logicText')} />
    </TrackOverview>
  );
}
