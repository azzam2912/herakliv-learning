import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { JLPT } from '../lib/levels.js';
import { plain, reading } from '../lib/ruby.js';
import { GRAMMAR } from '../data/nihongo/grammar.js';
import { Page, PageHeader, Segmented } from '../components/ui.jsx';
import RichText from '../components/RichText.jsx';

// Searchable text: the pattern in kanji and in kana, and its meaning in both languages.
const clean = (s) => s.toLowerCase().replace(/[〜~・\s()]/g, '');
const ROWS = GRAMMAR.map((g) => ({ ...g, key: clean([plain(g.pattern), reading(g.pattern), g.text.id, g.text.en].join('|')) }));

export default function Grammar() {
  const { t, tx } = useT();
  const [level, setLevel] = useState('all');
  const [query, setQuery] = useState('');
  const q = clean(query);
  const shown = ROWS.filter((g) => (level === 'all' || g.level === level) && g.key.includes(q));
  return (
    <Page>
      <PageHeader back={{ to: '/nihongo', label: t('nav.nihongo') }} title={t('grammar.title')} lead={t('grammar.lead')} />
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <Segmented value={level} onChange={setLevel} options={[['all', t('levels.all')], ...JLPT.map((v) => [v, t(`levels.${v}`)])]} label={t('jlpt.level')} />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('grammar.placeholder')} aria-label={t('common.search')}
          className="flex-1 min-w-[220px] h-11 px-3.5 rounded-md border border-hairline bg-surface text-[16px]" />
      </div>
      <p aria-live="polite" className="font-mono text-[12px] text-ink-mute mb-2">{t('grammar.count', { n: shown.length })}</p>
      {!shown.length && <p className="text-[15px] text-ink-soft">{t('grammar.none')}</p>}
      <ul className="border-t border-hairline">
        {shown.map((g) => (
          <li key={`${g.lesson}-${g.pattern}`} className="border-b border-hairline-soft">
            <Link to={`/nihongo/lessons/${g.lesson}${g.at ? `?at=${g.at}` : ''}`} className="grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] items-baseline gap-x-5 px-2 py-2.5 min-h-[44px] hover:bg-surface-alt transition-colors">
              <span className="text-[17px] leading-[1.8] text-crimson-ink"><RichText text={g.pattern} /></span>
              <span className="row-start-2 sm:row-start-auto text-[14.5px] text-ink-soft">{tx(g.text)}</span>
              <span className="font-mono text-[12px] text-ink-mute">{t(`levels.${g.level}`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
