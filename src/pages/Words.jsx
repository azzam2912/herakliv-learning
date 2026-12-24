import { useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { plain, reading } from '../lib/ruby.js';
import { WORDS, KANJI } from '../data/nihongo/words.js';
import { Button } from '../components/Button.jsx';
import { Card, Page, PageHeader, Segmented, SpeakButton, Toggle } from '../components/ui.jsx';
import { Jp, useFurigana } from '../components/RichText.jsx';

const ALL = WORDS.flatMap((g) => g.items.map((x) => ({
  ...x, level: g.level, key: [plain(x.jp), reading(x.jp), x.romaji, x.meaning.id, x.meaning.en].join('|').toLowerCase(),
})));
const MOST = 60; // search results drawn at once

function WordGrid({ items }) {
  const { tx } = useT();
  return (
    <div className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3 border-t border-hairline">
      {items.map((x) => (
        <div key={x.id} className="flex items-center gap-2 border-b border-hairline-soft py-2">
          <div className="flex-1 min-w-0">
            <Jp text={x.jp} className="text-[20px] leading-[1.8]" />
            <p className="text-[14.5px] text-ink-soft">{tx(x.meaning)} <span className="font-mono text-[13px] text-ink-mute">· {x.romaji || reading(x.jp)}</span></p>
          </div>
          <SpeakButton text={plain(x.jp)} />
        </div>
      ))}
    </div>
  );
}

/** A theme draws its words only while it is open: N3 alone has over two thousand. */
function Theme({ group }) {
  const { t, tx } = useT();
  const [open, setOpen] = useState(false);
  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)} className="border-b border-hairline">
      <summary className="cursor-pointer py-3 px-1 hover:bg-surface-alt transition-colors">
        <h2 className="inline font-serif text-[20px] font-medium tracking-tightish text-ink">{tx(group.title)}</h2>
        <span className="ml-3 font-mono text-[12px] text-ink-mute">{t('words.count', { n: group.items.length })}</span>
      </summary>
      {open && (
        <div className="pt-2 pb-8">
          <Button to={`/review?theme=${group.id}`} variant="soft" size="sm" className="mb-4">{t('words.reviewTheme')}</Button>
          <WordGrid items={group.items} />
        </div>
      )}
    </details>
  );
}

function WordList({ level }) {
  const { t } = useT();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const groups = WORDS.filter((g) => g.level === level);
  const found = q ? ALL.filter((x) => x.key.includes(q)) : [];
  return (
    <>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('words.placeholder')} aria-label={t('common.search')}
        className="w-full max-w-[460px] h-11 px-3.5 mb-4 rounded-md border border-hairline bg-surface text-[16px]" />
      <p aria-live="polite" className="mb-3 font-mono text-[12px] text-ink-mute">
        {q ? t(found.length > MOST ? 'words.foundMost' : 'words.count', { n: found.length, most: MOST }) : t('words.inLevel', { n: groups.reduce((s, g) => s + g.items.length, 0), themes: groups.length })}
      </p>
      {q ? <WordGrid items={found.slice(0, MOST)} /> : <div className="border-t border-hairline">{groups.map((g) => <Theme key={g.id} group={g} />)}</div>}
      <p className="mt-8 text-[13px] text-ink-mute">{t('words.credit')} <a href="http://www.tanos.co.uk/jlpt/" className="underline underline-offset-2 hover:text-ink">Jonathan Waller, JLPT Resources</a> (CC BY).</p>
    </>
  );
}

export default function Words() {
  const { t, tx } = useT();
  const [tab, setTab] = useState('words');
  const [level, setLevel] = useState('n5');
  const [furigana, setFurigana] = useFurigana();
  return (
    <Page>
      <PageHeader back={{ to: '/nihongo', label: t('nav.nihongo') }} title={t('words.title')} lead={t('words.lead')} />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
        <Segmented value={tab} onChange={setTab} options={[['words', t('words.words')], ['kanji', t('words.kanji')]]} label={t('nihongo.words')} />
        <Segmented value={level} onChange={setLevel} options={['n5', 'n4', 'n3'].map((v) => [v, t(`levels.${v}`)])} label={t('jlpt.level')} />
        <Toggle checked={furigana} onChange={setFurigana}>{t('common.furigana')}</Toggle>
        <Button to={`/review?deck=${tab}${level === 'n5' ? '' : `-${level}`}`} variant="ghost" size="sm">{t('kana.reviewLink')}</Button>
      </div>
      {tab === 'words' ? (
        <WordList level={level} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {KANJI.filter((k) => k.level === level).map((k) => (
            <Card key={k.id} className="p-4 flex gap-4">
              <span lang="ja" className="font-jp text-[58px] leading-none text-ink pt-1">{k.k}</span>
              <div className="flex-1 min-w-0 text-[14.5px]">
                <p className="font-medium text-ink">{tx(k.meaning)}</p>
                <p className="text-ink-soft text-[14px]">
                  {k.on && <span className="mr-3"><span className="font-mono text-[11px] uppercase text-ink-mute">{t('words.on')}</span> <span lang="ja" className="font-jp">{k.on}</span></span>}
                  {k.kun && <span><span className="font-mono text-[11px] uppercase text-ink-mute">{t('words.kun')}</span> <span lang="ja" className="font-jp">{k.kun}</span></span>}
                </p>
                <p className="mt-1 border-t border-hairline-soft pt-1"><Jp text={k.example.jp} className="text-[18px] leading-[1.8]" /> <span className="text-ink-soft">{tx(k.example.meaning)}</span></p>
              </div>
              <SpeakButton text={plain(k.example.jp)} className="-mr-2 -mt-1" />
            </Card>
          ))}
        </div>
      )}
    </Page>
  );
}
