import { useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { plain, reading } from '../lib/ruby.js';
import { WORDS, KANJI } from '../data/nihongo/words.js';
import { Button } from '../components/Button.jsx';
import { Card, Page, PageHeader, Segmented, SpeakButton, Toggle } from '../components/ui.jsx';
import { Jp, useFurigana } from '../components/RichText.jsx';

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
        <div className="space-y-10">
          {WORDS.filter((g) => g.level === level).map((g) => (
            <section key={g.id}>
              <h2 className="font-serif text-[23px] font-medium tracking-tightish mb-3">{tx(g.title)}</h2>
              <div className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3 border-t border-hairline">
                {g.items.map((x) => (
                  <div key={x.id} className="flex items-center gap-2 border-b border-hairline-soft py-2">
                    <div className="flex-1 min-w-0">
                      <Jp text={x.jp} className="text-[20px] leading-[1.8]" />
                      <p className="text-[14.5px] text-ink-soft">{tx(x.meaning)} <span className="font-mono text-[13px] text-ink-mute">· {x.romaji || reading(x.jp)}</span></p>
                    </div>
                    <SpeakButton text={plain(x.jp)} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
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
