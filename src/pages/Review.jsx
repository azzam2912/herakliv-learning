import { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { exportProgress, importProgress, read, useCards } from '../lib/storage.js';
import { GRADES, buildQueue, dayNumber, review } from '../lib/srs.js';
import { DECKS, themeDeck } from '../lib/decks.js';
import { Button } from '../components/Button.jsx';
import { Card, Page, PageHeader, SpeakButton } from '../components/ui.jsx';
import { Jp } from '../components/RichText.jsx';

const NEW_PER_DAY = 10;
const queueFor = (deck, extra = 0) => {
  const { due, fresh } = buildQueue(deck.cards.map((c) => c.id), read('hl_srs', {}), dayNumber(), NEW_PER_DAY + extra);
  return [...due, ...fresh];
};

function Session({ deck, onExit }) {
  const { t, tx } = useT();
  const [cards, setCards] = useCards();
  const [extra, setExtra] = useState(0);
  const [queue, setQueue] = useState(() => queueFor(deck));
  const [open, setOpen] = useState(false);
  const card = deck.cards.find((c) => c.id === queue[0]);
  const today = dayNumber();
  const unseen = deck.cards.some((c) => !cards[c.id]);

  const grade = useCallback((g) => {
    const id = queue[0];
    setCards((all) => ({ ...all, [id]: review(all[id], g, dayNumber()) }));
    setQueue((q) => (g === 'again' ? [...q.slice(1), id] : q.slice(1)));
    setOpen(false);
  }, [queue, setCards]);

  useEffect(() => {
    const onKey = (e) => {
      if (!card || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ' ' && !open) { e.preventDefault(); setOpen(true); }
      const g = Object.keys(GRADES)[Number(e.key) - 1];
      if (open && g) grade(g);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [card, open, grade]);

  if (!card) {
    return (
      <Card className="max-w-[560px] mx-auto p-8 text-center">
        <h2 className="font-serif text-[26px] font-medium tracking-tightish">{t('review.finish')}</h2>
        <p className="mt-2 text-[15px] text-ink-soft">{t('review.finishText')}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="soft" onClick={onExit}>{t('review.toDecks')}</Button>
          {unseen && <Button variant="ghost" onClick={() => { setExtra(extra + NEW_PER_DAY); setQueue(queueFor(deck, extra + NEW_PER_DAY)); }}>{t('review.more')}</Button>}
        </div>
      </Card>
    );
  }

  const long = card.front.length > 6;
  return (
    <div className="max-w-[560px] mx-auto">
      <div className="flex items-center justify-between mb-3">
        <Button variant="ghost" size="sm" onClick={onExit}>{t('review.toDecks')}</Button>
        <span className="font-mono text-[12px] text-ink-mute">{t('review.left', { n: queue.length })}</span>
      </div>
      <Card className="p-6 min-h-[320px] flex flex-col items-center justify-center text-center">
        <span lang="ja" className={`font-jp text-ink ${long ? 'text-[30px] leading-[1.6]' : 'text-[72px] leading-[1.3]'}`}>{card.front}</span>
        {open && (
          <div className="mt-4 pt-4 border-t border-hairline-soft w-full space-y-1.5 animate-hv-rise">
            {card.reading && <p lang="ja" className="font-jp text-[19px] text-ink-soft">{card.reading}</p>}
            {card.romaji && <p className="font-mono text-[16px] text-ink-mute">{card.romaji}</p>}
            {card.meaning && <p className="text-[18px] text-ink">{tx(card.meaning)}</p>}
            {card.example && <p className="text-[15px] text-ink-soft"><Jp text={card.example.jp} className="text-[19px]" /> · {tx(card.example.meaning)}</p>}
            <SpeakButton text={card.say} />
          </div>
        )}
      </Card>
      {open ? (
        <div className="mt-4 grid grid-cols-4 gap-2">
          {Object.keys(GRADES).map((g) => {
            const next = review(cards[card.id], g, today);
            return (
              <button key={g} type="button" onClick={() => grade(g)} className="min-h-[56px] rounded-md border border-hairline bg-surface hover:bg-surface-alt transition-colors px-1">
                <span className={`block text-[14px] font-medium ${g === 'again' ? 'text-crimson-ink' : g === 'good' ? 'text-emerald-ink' : 'text-ink'}`}>{t(`review.grade.${g}`)}</span>
                <span className="block text-[12px] text-ink-mute">{next.due === today ? t('review.soon') : t(next.days === 1 ? 'review.day' : 'review.days', { n: next.days })}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <Button className="mt-4 w-full" size="lg" onClick={() => setOpen(true)}>{t('review.reveal')}</Button>
      )}
      <p className="hidden sm:block mt-3 text-center text-[13px] text-ink-mute">{t('review.keys')}</p>
    </div>
  );
}

function Backup() {
  const { t } = useT();
  const file = useRef(null);
  const [message, setMessage] = useState('');
  const download = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'herakliv-learning.json' });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const restore = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f || !window.confirm(t('review.confirm'))) return;
    try {
      importProgress(await f.text());
      setMessage('review.imported');
    } catch {
      setMessage('review.badFile');
    }
  };
  return (
    <section className="mt-12 pt-8 border-t border-hairline">
      <h2 className="font-serif text-[21px] font-medium tracking-tightish">{t('review.backup')}</h2>
      <p className="mt-1 text-[15px] text-ink-soft max-w-[560px]">{t('review.backupText')}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant="soft" size="sm" onClick={download}>{t('review.export')}</Button>
        <Button variant="ghost" size="sm" onClick={() => file.current.click()}>{t('review.import')}</Button>
        <input ref={file} type="file" accept="application/json,.json" onChange={restore} className="hidden" />
        <span role="status" className="text-[14px] text-ink-soft">{message && t(message)}</span>
      </div>
    </section>
  );
}

export default function Review() {
  const { t, tx } = useT();
  const [params, setParams] = useSearchParams();
  const [cards] = useCards();
  const deck = DECKS.find((d) => d.id === params.get('deck')) || themeDeck(params.get('theme'));

  return (
    <Page>
      {deck ? (
        <>
          <h1 className="sr-only">{deck.title ? tx(deck.title) : t(`review.decks.${deck.id}`)}</h1>
          <Session key={deck.id} deck={deck} onExit={() => setParams({})} />
        </>
      ) : (
        <>
          <PageHeader title={t('review.title')} lead={t('review.lead')} />
          <div className="space-y-2.5">
            {DECKS.map((d) => {
              const { due, fresh } = buildQueue(d.cards.map((c) => c.id), cards, dayNumber(), NEW_PER_DAY);
              const seen = d.cards.filter((c) => cards[c.id]).length;
              const ready = due.length + fresh.length > 0;
              return (
                <Card key={d.id} className="px-5 py-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <span aria-hidden="true" lang="ja" className="w-12 h-12 rounded-md bg-crimson-soft text-crimson-ink flex items-center justify-center font-jp text-[22px]">{d.cards[0].front[0]}</span>
                  <div className="flex-1 min-w-[180px]">
                    <h2 className="font-serif text-[20px] font-medium leading-tight tracking-tightish">{t(`review.decks.${d.id}`)}</h2>
                    <p className="text-[14px] text-ink-soft">{t('review.learned', { n: seen, total: d.cards.length })}</p>
                  </div>
                  <p className="font-mono text-[12px] text-ink-mute">{ready ? `${t('review.due', { n: due.length })} · ${t('review.fresh', { n: fresh.length })}` : t('review.nothing')}</p>
                  <Button size="sm" variant={due.length ? 'primary' : 'soft'} onClick={() => setParams({ deck: d.id })} aria-label={`${t('review.start')}: ${t(`review.decks.${d.id}`)}`}>{t('review.start')}</Button>
                </Card>
              );
            })}
          </div>
          <Backup />
        </>
      )}
    </Page>
  );
}
