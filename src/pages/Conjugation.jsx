import { useRef, useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { alternatives, conjugate, FORMS } from '../lib/conjugate.js';
import { fromRomaji } from '../lib/kana.js';
import { reading } from '../lib/ruby.js';
import { speak } from '../lib/speech.js';
import { VERBS } from '../data/nihongo/verbs.js';
import { Button } from '../components/Button.jsx';
import { Card, Chip, Page, PageHeader, SpeakButton } from '../components/ui.jsx';
import { Jp } from '../components/RichText.jsx';

const pick = (xs) => xs[Math.floor(Math.random() * xs.length)];
const deal = (forms, last) => {
  let q;
  do q = { verb: pick(VERBS), form: pick(forms) }; while (last && q.verb === last.verb && q.form === last.form);
  return q;
};
const START = ['masu', 'nai', 'te', 'ta'];

export default function Conjugation() {
  const { t, tx } = useT();
  const [forms, setForms] = useState(START);
  const [q, setQ] = useState(() => deal(START));
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const input = useRef(null);
  const base = reading(q.verb.jp);
  const answer = conjugate(base, q.verb.kind, q.form);

  const next = (from = forms) => { setQ((old) => deal(from, old)); setTyped(''); setResult(null); input.current?.focus(); };
  const toggle = (f) => {
    const list = forms.includes(f) ? forms.filter((x) => x !== f) : [...forms, f];
    if (!list.length) return;
    setForms(list);
    next(list);
  };
  const submit = (e) => {
    e.preventDefault();
    if (result) { next(); return; }
    const text = typed.trim();
    if (!text) return;
    const kana = /^[ぁ-ゖ]+$/.test(text) ? text : fromRomaji(text);
    const ok = kana === answer || alternatives(base, q.verb.kind, q.form).includes(kana);
    setResult(ok ? 'right' : 'wrong');
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    speak(answer);
  };

  return (
    <Page>
      <PageHeader back={{ to: '/nihongo', label: t('nav.nihongo') }} title={t('conj.title')} lead={t('conj.lead')} />
      <div role="group" aria-label={t('conj.forms')} className="flex flex-wrap gap-2 mb-8">
        {FORMS.map((f) => <Chip key={f} on={forms.includes(f)} onClick={() => toggle(f)}>{t(`conj.${f}`)}</Chip>)}
      </div>
      <Card className="max-w-[520px] mx-auto p-6 text-center">
        <Jp text={q.verb.jp} className="text-[40px] leading-[1.9] text-ink" />
        <p className="text-[14.5px] text-ink-soft">{tx(q.verb.meaning)}</p>
        <p className="mt-4 text-[17px] text-crimson-ink font-medium">→ {t(`conj.${q.form}`)}</p>
        <form onSubmit={submit} className="mt-4 space-y-3">
          <label className="block">
            <span className="block text-[13px] text-ink-mute mb-1.5">{t('conj.prompt')}</span>
            <input ref={input} value={typed} readOnly={Boolean(result)} onChange={(e) => setTyped(e.target.value)} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck="false"
              className={`w-full h-12 text-center font-mono text-[18px] rounded-md border bg-bg ${result === 'right' ? 'border-emerald' : result === 'wrong' ? 'border-crimson' : 'border-hairline'}`} />
          </label>
          <div aria-live="polite" className="min-h-[44px] flex items-center justify-center gap-2 text-[16px]">
            {result && (
              <>
                <span className={result === 'right' ? 'text-emerald-ink' : 'text-crimson-ink'}>{result === 'right' ? `✓ ${t('common.right')}` : t('common.wrong')}</span>
                <span lang="ja" className="font-jp text-[22px] text-ink">{answer}</span>
                <SpeakButton text={answer} />
              </>
            )}
          </div>
          <Button type="submit" className="w-full">{t(result ? 'conj.next' : 'conj.check')}</Button>
        </form>
      </Card>
      <p className="mt-4 text-center font-mono text-[12px] text-ink-mute">{t('kana.score', score)}</p>
    </Page>
  );
}
