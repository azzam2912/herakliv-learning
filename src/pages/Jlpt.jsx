import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { dealJlpt } from '../lib/jlpt.js';
import id from '../lib/locales/id.js';
import en from '../lib/locales/en.js';
import { Button } from '../components/Button.jsx';
import { Page, PageHeader, Segmented } from '../components/ui.jsx';
import { Question } from '../components/Lesson.jsx';

// Both languages at once, so switching language keeps the questions.
const asker = (key) => (w) => ({ id: id.jlpt[key].replace('{w}', `**${w}**`), en: en.jlpt[key].replace('{w}', `**${w}**`) });
const ASK = { reading: asker('askReading'), vocab: asker('askMeaning') };

export default function Jlpt() {
  const { t, tx } = useT();
  const [level, setLevel] = useState('n5');
  const [type, setType] = useState('grammar');
  const [round, setRound] = useState(() => ({ n: 0, items: dealJlpt('n5', 'grammar', ASK) }));
  const [score, setScore] = useState({ right: 0, total: 0 });
  const renew = (l = level, k = type) => {
    setLevel(l); setType(k);
    setRound((r) => ({ n: r.n + 1, items: dealJlpt(l, k, ASK) }));
    setScore({ right: 0, total: 0 });
  };
  return (
    <Page narrow>
      <PageHeader back={{ to: '/nihongo', label: t('nav.nihongo') }} title={t('jlpt.title')} lead={t('jlpt.lead')} />
      <div className="flex flex-wrap gap-3 mb-8">
        <Segmented value={level} onChange={(v) => renew(v)} options={['n5', 'n4', 'n3'].map((v) => [v, t(`levels.${v}`)])} label={t('jlpt.level')} />
        <Segmented value={type} onChange={(v) => renew(level, v)} options={['grammar', 'reading', 'vocab'].map((v) => [v, t(`jlpt.${v}`)])} label={t('jlpt.type')} />
      </div>
      <div className="space-y-4">
        {round.items.map((q, i) => (
          <div key={`${round.n}-${i}`}>
            <Question item={q} n={i + 1} onAnswer={(ok) => setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }))} />
            {q.lesson && <p className="px-5 text-[13px] text-ink-mute">{t('jlpt.toLesson')} <Link to={`/nihongo/lessons/${q.lesson.id}`} className="inline-flex items-center min-h-[44px] sm:min-h-[32px] text-navy underline underline-offset-2 hover:text-crimson">{tx(q.lesson.title)}</Link></p>}
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button onClick={() => { renew(); window.scrollTo(0, 0); }}>{t('jlpt.again')}</Button>
        <p aria-live="polite" className="font-mono text-[13px] text-ink-soft">{t('jlpt.score', score)}</p>
      </div>
    </Page>
  );
}
