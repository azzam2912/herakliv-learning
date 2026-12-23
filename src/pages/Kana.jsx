import { useRef, useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { BASIC, VOICED, COMBO, isReading, toKatakana } from '../lib/kana.js';
import { speak } from '../lib/speech.js';
import { Button } from '../components/Button.jsx';
import { Card, Chip, Page, PageHeader, Segmented, SpeakButton } from '../components/ui.jsx';

const SETS = { basic: BASIC, voiced: VOICED, combo: COMBO };
const cellsOf = (keys) => keys.flatMap((k) => SETS[k].flatMap((r) => r.cells.filter(Boolean)));

function Chart({ rows, show }) {
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r.key} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${rows[0].cells.length}, minmax(0, 1fr))` }}>
          {r.cells.map((c, i) => (c ? (
            <button key={c.h} type="button" onClick={() => speak(show(c.h))} className="bg-surface border border-hairline rounded-md py-2.5 hover:border-crimson hover:bg-crimson-soft transition-colors">
              <span lang="ja" className="block font-jp text-[26px] sm:text-[30px] leading-tight text-ink">{show(c.h)}</span>
              <span className="block font-mono text-[13px] text-ink-mute">{c.r}</span>
            </button>
          ) : <span key={i} />))}
        </div>
      ))}
    </div>
  );
}

const draw = (pool, last) => {
  const options = pool.length > 1 ? pool.filter((c) => c !== last) : pool;
  return options[Math.floor(Math.random() * options.length)];
};

function Drill({ show }) {
  const { t } = useT();
  const [sets, setSets] = useState(['basic']);
  const [card, setCard] = useState(() => draw(cellsOf(['basic'])));
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState(null); // null | 'right' | 'wrong'
  const [score, setScore] = useState({ right: 0, total: 0 });
  const input = useRef(null);

  const next = (keys = sets) => {
    setCard((c) => draw(cellsOf(keys), c));
    setTyped('');
    setResult(null);
    input.current?.focus();
  };
  const toggle = (k) => {
    const keys = sets.includes(k) ? sets.filter((x) => x !== k) : [...sets, k];
    if (!keys.length) return; // always keep one group on
    setSets(keys);
    next(keys);
  };
  const submit = (e) => {
    e.preventDefault();
    if (result) return next();
    if (!typed.trim()) return;
    const ok = isReading(card, typed);
    setResult(ok ? 'right' : 'wrong');
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    speak(show(card.h));
  };

  return (
    <div className="max-w-[480px] mx-auto">
      <div role="group" aria-label={t('kana.sets')} className="flex flex-wrap gap-2 mb-5 justify-center">
        {Object.keys(SETS).map((k) => <Chip key={k} on={sets.includes(k)} onClick={() => toggle(k)}>{t(`kana.${k}`)}</Chip>)}
      </div>
      <Card className="p-6 text-center">
        <div className="relative">
          <span lang="ja" className="font-jp text-[96px] leading-[1.3] text-ink">{show(card.h)}</span>
          {result && <SpeakButton text={show(card.h)} className="absolute right-0 top-0" />}
        </div>
        <form onSubmit={submit} className="mt-3 space-y-3">
          <label className="block">
            <span className="block text-[13px] text-ink-mute mb-1.5">{t('kana.prompt')}</span>
            <input ref={input} value={typed} readOnly={Boolean(result)} onChange={(e) => setTyped(e.target.value)} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck="false"
              className={`w-full h-12 text-center font-mono text-[18px] rounded-md border bg-bg ${result === 'right' ? 'border-emerald' : result === 'wrong' ? 'border-crimson' : 'border-hairline'}`} />
          </label>
          <p aria-live="polite" className={`min-h-[24px] text-[15px] ${result === 'right' ? 'text-emerald-ink' : 'text-crimson-ink'}`}>
            {result === 'right' && `✓ ${t('common.right')}`}
            {result === 'wrong' && `${t('common.wrong')}. ${t('kana.answer', { r: card.r })}`}
          </p>
          <Button type="submit" className="w-full">{t(result ? 'kana.next' : 'kana.check')}</Button>
        </form>
      </Card>
      <p className="mt-4 text-center font-mono text-[12px] text-ink-mute">{t('kana.score', score)}</p>
    </div>
  );
}

export default function Kana() {
  const { t } = useT();
  const [script, setScript] = useState('hiragana');
  const [mode, setMode] = useState('table');
  const show = script === 'hiragana' ? (s) => s : toKatakana;
  return (
    <Page>
      <PageHeader back={{ to: '/nihongo', label: t('nav.nihongo') }} title={t('kana.title')} lead={t('kana.lead')} />
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <Segmented value={script} onChange={setScript} options={[['hiragana', 'Hiragana'], ['katakana', 'Katakana']]} label="Kana" />
        <Segmented value={mode} onChange={setMode} options={[['table', t('kana.table')], ['drill', t('kana.drill')]]} label={t('nav.menu')} />
        <Button to={`/review?deck=${script}`} variant="ghost" size="sm">{t('kana.reviewLink')}</Button>
      </div>
      {mode === 'drill' ? <Drill show={show} /> : (
        <div className="grid gap-10 lg:grid-cols-2">
          <section><h2 className="font-serif text-[22px] font-medium mb-3">{t('kana.basic')}</h2><Chart rows={BASIC} show={show} /></section>
          <div className="space-y-10">
            <section><h2 className="font-serif text-[22px] font-medium mb-3">{t('kana.voiced')}</h2><Chart rows={VOICED} show={show} /></section>
            <section><h2 className="font-serif text-[22px] font-medium mb-3">{t('kana.combo')}</h2><Chart rows={COMBO} show={show} /></section>
          </div>
        </div>
      )}
    </Page>
  );
}
