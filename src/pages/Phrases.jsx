import { useEffect, useRef, useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { plain, reading } from '../lib/ruby.js';
import { PHRASES } from '../data/nihongo/phrases.js';
import { Button } from '../components/Button.jsx';
import { Card, Chip, Page, PageHeader, SpeakButton, Toggle } from '../components/ui.jsx';
import RichText, { Jp, useFurigana } from '../components/RichText.jsx';

/** Full-screen phrase to hold out to someone. */
function ShowDialog({ item, onClose }) {
  const { t, tx } = useT();
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} aria-label={tx(item.meaning)} className="m-0 w-screen h-[100dvh] max-w-none max-h-none bg-surface text-ink p-6">
      <div className="h-full flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
          <Jp text={item.jp} className="text-[clamp(34px,8vw,84px)] leading-[1.8]" />
          <p className="text-[15px] text-ink-mute">{tx(item.meaning)}</p>
        </div>
        <div className="flex justify-center items-center gap-3">
          <SpeakButton text={plain(item.jp)} />
          <Button variant="soft" onClick={() => ref.current.close()}>{t('common.close')}</Button>
        </div>
      </div>
    </dialog>
  );
}

export default function Phrases() {
  const { t, tx } = useT();
  const [group, setGroup] = useState('all');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(null);
  const [furigana, setFurigana] = useFurigana();
  const q = query.trim().toLowerCase();
  const match = (x) => !q || [plain(x.jp), reading(x.jp), x.romaji, x.meaning.id, x.meaning.en].some((s) => s.toLowerCase().includes(q));
  const groups = PHRASES.filter((g) => q || group === 'all' || g.id === group)
    .map((g) => ({ ...g, items: g.items.filter(match) })).filter((g) => g.items.length);

  return (
    <Page>
      <PageHeader back={{ to: '/nihongo', label: t('nav.nihongo') }} title={t('phrases.title')} lead={t('phrases.lead')} />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-4">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('phrases.placeholder')} aria-label={t('common.search')}
          className="flex-1 min-w-[240px] h-11 px-4 rounded-md border border-hairline bg-surface text-[15px] placeholder:text-ink-mute" />
        <Toggle checked={furigana} onChange={setFurigana}>{t('common.furigana')}</Toggle>
      </div>
      {!q && (
        <div className="flex flex-wrap gap-2 mb-8">
          <Chip on={group === 'all'} onClick={() => setGroup('all')}>{t('phrases.all')}</Chip>
          {PHRASES.map((g) => <Chip key={g.id} on={group === g.id} onClick={() => setGroup(g.id)}>{tx(g.title)}</Chip>)}
        </div>
      )}
      {!groups.length && <p className="py-10 text-ink-soft">{t('phrases.none')}</p>}
      <div className="space-y-10">
        {groups.map((g) => (
          <section key={g.id}>
            <h2 className="font-serif text-[23px] font-medium tracking-tightish mb-3">{tx(g.title)}</h2>
            <Card className="divide-y divide-hairline-soft">
              {g.items.map((x) => (
                <div key={x.id} className="px-4 sm:px-5 py-3.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <div className="flex-1 min-w-[220px]">
                    <p className="text-[15.5px] font-medium text-ink">{tx(x.meaning)}</p>
                    <Jp text={x.jp} className="text-[21px] leading-[1.9]" />
                    <p className="font-mono text-[13px] text-ink-mute">{x.romaji}</p>
                    {x.note && <p className="mt-1 text-[14px] text-ink-soft"><RichText text={tx(x.note)} /></p>}
                  </div>
                  <div className="flex items-center gap-1">
                    <SpeakButton text={plain(x.jp)} />
                    <Button variant="ghost" size="sm" onClick={() => setShown(x)}>{t('phrases.show')}</Button>
                  </div>
                </div>
              ))}
            </Card>
          </section>
        ))}
      </div>
      <p className="mt-8 text-[13px] text-ink-mute">{t('phrases.style')}</p>
      {shown && <ShowDialog item={shown} onClose={() => setShown(null)} />}
    </Page>
  );
}
