import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { checkAnswer, showAnswer } from '../lib/si.js';
import { labLink } from '../lib/labLink.js';
import { useExams } from '../lib/storage.js';
import { EXAMS, EXAM_TOPICS } from '../data/circuits/exams.js';
import { Button } from '../components/Button.jsx';
import { Card, Page, PageHeader } from '../components/ui.jsx';
import RichText from '../components/RichText.jsx';
import Schematic from '../components/Schematic.jsx';

const NONE = [];
const meta = 'font-mono text-[12px] text-ink-mute';

export default function Exams() {
  const { t, tx } = useT();
  const [solved] = useExams();
  return (
    <Page narrow>
      <PageHeader back={{ to: '/circuits', label: t('nav.circuits') }} title={t('exam.title')} lead={t('exam.lead')} />
      {EXAM_TOPICS.map((g) => (
        <section key={g.id} className="mb-9">
          <h2 className="font-serif text-[22px] font-medium tracking-tightish text-ink mb-2">{t(`exam.topics.${g.id}`)}</h2>
          <ul className="border-t border-hairline">
            {g.items.map((x) => (
              <li key={x.id} className="border-b border-hairline-soft">
                <Link to={`/circuits/exam/${x.id}`} className="flex flex-wrap items-baseline justify-between gap-x-5 px-2 py-3 min-h-[44px] hover:bg-surface-alt transition-colors">
                  <span className="text-[16px] text-ink">{tx(x.title)}</span>
                  <span className={meta}>{t('exam.parts', { done: (solved[x.id] || NONE).length, n: x.parts.length })} · {t('exam.minutes', { n: x.minutes })}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Page>
  );
}

function Part({ part, i, solved, onSolved }) {
  const { t, tx } = useT();
  const [typed, setTyped] = useState('');
  const [verdict, setVerdict] = useState(null);
  const right = verdict === 'right';
  const field = `part-${i}`;
  const submit = (e) => {
    e.preventDefault();
    if (!typed.trim()) return;
    const v = checkAnswer(typed, part.answer, part.tol);
    setVerdict(v);
    if (v === 'right') onSolved(i);
  };
  return (
    <Card className="p-5 sm:p-6">
      <form onSubmit={submit}>
        <label htmlFor={field} className="block text-[16.5px] leading-[1.6] text-ink">
          <span className="font-mono text-[13px] text-navy mr-2">({'abcdef'[i]})</span><RichText text={tx(part.q)} />
          {solved && <span className="ml-2 text-[14px] text-emerald-ink">✓ <span className="sr-only">{t('common.done')}</span></span>}
        </label>
        <div className="mt-3 flex gap-2 max-w-[380px]">
          <div className="relative flex-1 min-w-0">
            <input id={field} value={typed} onChange={(e) => { setTyped(e.target.value); setVerdict(null); }} autoComplete="off" autoCapitalize="none" spellCheck="false"
              className="w-full h-11 pl-3.5 pr-12 rounded-md border border-hairline bg-bg font-mono text-[16px]" />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[14px] text-ink-mute pointer-events-none">{part.unit}</span>
          </div>
          <Button type="submit" variant="navy">{t('practice.check')}</Button>
        </div>
      </form>
      <p aria-live="polite" className={`text-[15px] ${verdict ? 'mt-2.5' : ''} ${right ? 'text-emerald-ink' : 'text-crimson-ink'}`}>
        {verdict && `${right ? '✓ ' : ''}${t(`practice.${verdict}`)}`}
      </p>
      <details className="mt-2">
        <summary className="cursor-pointer py-2.5 text-[14.5px] text-navy hover:text-crimson">{t('exam.solution')}</summary>
        <div className="pt-1 text-[15.5px] leading-[2] text-ink-soft overflow-x-auto"><RichText text={tx(part.sol)} /></div>
        <p className="mt-3 text-[15px]">{t('practice.answer')}: <strong className="font-mono font-medium text-ink">{showAnswer(part.answer, part.unit)}</strong></p>
      </details>
    </Card>
  );
}

function ExamBody({ exam: x }) {
  const { t, tx } = useT();
  const [all, setAll] = useExams();
  const solved = all[x.id] || NONE;
  const i = EXAMS.indexOf(x);
  const [prev, next] = [EXAMS[i - 1], EXAMS[i + 1]];
  const mark = (k) => setAll((s) => ({ ...s, [x.id]: [...new Set([...(s[x.id] || NONE), k])] }));
  return (
    <Page narrow>
      <PageHeader back={{ to: '/circuits/exam', label: t('exam.all') }} eyebrow={t(`exam.topics.${x.topic}`)} title={tx(x.title)} />
      <p className={`${meta} -mt-4 mb-6`}>{t('exam.parts', { done: solved.length, n: x.parts.length })} · {t('exam.minutes', { n: x.minutes })}</p>
      <p className="text-[17px] leading-[1.75] text-ink"><RichText text={tx(x.ask)} /></p>
      {x.els && <Card className="mt-6 p-5 flex justify-center"><Schematic els={x.els} alt={tx(x.title)} /></Card>}
      <details className="mt-4 mb-6">
        <summary className="cursor-pointer py-2.5 text-[15px] text-navy hover:text-crimson">{t('exam.hint')}</summary>
        <p className="text-[15.5px] leading-[1.8] text-ink-soft"><RichText text={tx(x.hint)} /></p>
      </details>
      <p className="mb-3 text-[14px] text-ink-mute">{t('exam.unitHint')}</p>
      <div className="space-y-4">
        {x.parts.map((q, k) => <Part key={q.q.en} part={q} i={k} solved={solved.includes(k)} onSolved={mark} />)}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button to={`/circuits/lessons/${x.lesson}`} variant="soft" size="sm">{t('exam.theory')}</Button>
        {x.netlist && <Button to={labLink(x.netlist, x.omega)} variant="soft" size="sm">{t('common.openLab')}</Button>}
      </div>
      <nav className="mt-8 pt-5 border-t border-hairline flex flex-wrap justify-between gap-3">
        {prev ? <Button to={`/circuits/exam/${prev.id}`} variant="ghost">← {tx(prev.title)}</Button> : <span />}
        {next && <Button to={`/circuits/exam/${next.id}`} variant="ghost">{tx(next.title)} →</Button>}
      </nav>
    </Page>
  );
}

export function ExamPage() {
  const { id } = useParams();
  const exam = EXAMS.find((x) => x.id === id);
  if (!exam) return <Navigate to="/circuits/exam" replace />;
  return <ExamBody key={id} exam={exam} />;
}
