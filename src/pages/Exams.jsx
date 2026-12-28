import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { checkAnswer, showAnswer } from '../lib/si.js';
import { labLink } from '../lib/labLink.js';
import { useExams } from '../lib/storage.js';
import { toneOf } from '../lib/levels.js';
import { ExamList } from '../components/Lesson.jsx';
import { Button } from '../components/Button.jsx';
import { Card, Page, PageHeader } from '../components/ui.jsx';
import RichText from '../components/RichText.jsx';
import Schematic from '../components/Schematic.jsx';

const NONE = [];
const meta = 'font-mono text-[12px] text-ink-mute';

/** Text with a blank line between its paragraphs. A paragraph of lines "| a | b |" is a table with its header first. */
function Paragraphs({ text, className }) {
  return (
    <div className={`${className} space-y-3`}>
      {text.split(/\n\s*\n/).map((x) => (x.trim()[0] === '|' ? <Rows key={x} text={x} /> : <p key={x}><RichText text={x} /></p>))}
    </div>
  );
}

function Rows({ text }) {
  const [head, ...rows] = text.trim().split('\n').map((line) => line.trim().slice(1, -1).split(/ \|(?= )/).map((c) => c.trim()));
  return (
    <div className="overflow-x-auto">
      <table className="text-[15px] leading-[1.6] text-left">
        <thead><tr>{head.map((c, i) => <th key={i} scope="col" className="pr-6 py-1.5 font-medium border-b border-hairline whitespace-nowrap"><RichText text={c} /></th>)}</tr></thead>
        <tbody>{rows.map((row, k) => <tr key={k}>{row.map((c, i) => <td key={i} className="pr-6 py-1.5 border-b border-hairline-soft whitespace-nowrap"><RichText text={c} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** `topics` is a list of { id, items }. Every exam id is unique across tracks, because it is saved progress. */
export default function Exams({ track, topics }) {
  const { t } = useT();
  const name = track.slice(1);
  return (
    <Page narrow>
      <PageHeader back={{ to: track, label: t(`nav.${name}`) }} title={t('exam.title')} lead={t(`exam.leads.${name}`)} />
      {topics.map((g) => (
        <section key={g.id} className="mb-9">
          <h2 className="font-serif text-[22px] font-medium tracking-tightish text-ink mb-2">{t(`exam.topics.${g.id}`)}</h2>
          <ExamList track={track} items={g.items} />
        </section>
      ))}
    </Page>
  );
}

function Part({ part, i, solved, onSolved, tone }) {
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
          <span className="font-mono text-[13px] text-navy mr-2">({'abcdefgh'[i]})</span><RichText text={tx(part.q)} />
          {solved && <span className="ml-2 text-[14px] text-emerald-ink">✓ <span className="sr-only">{t('common.done')}</span></span>}
        </label>
        <div className="mt-3 flex gap-2 max-w-[380px]">
          <div className="relative flex-1 min-w-0">
            <input id={field} value={typed} onChange={(e) => { setTyped(e.target.value); setVerdict(null); }} autoComplete="off" autoCapitalize="none" spellCheck="false"
              className="w-full h-11 pl-3.5 pr-12 rounded-md border border-hairline bg-bg font-mono text-[16px]" />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[14px] text-ink-mute pointer-events-none">{part.unit}</span>
          </div>
          <Button type="submit" variant={tone}>{t('practice.check')}</Button>
        </div>
      </form>
      <p aria-live="polite" className={`text-[15px] ${verdict ? 'mt-2.5' : ''} ${right ? 'text-emerald-ink' : 'text-crimson-ink'}`}>
        {verdict && `${right ? '✓ ' : ''}${t(`practice.${verdict}`)}`}
      </p>
      <details className="mt-2">
        <summary className="cursor-pointer py-2.5 text-[14.5px] text-navy hover:text-crimson">{t('exam.solution')}</summary>
        <Paragraphs text={tx(part.sol)} className="pt-1 text-[15.5px] leading-[2] text-ink-soft overflow-x-auto" />
        <p className="mt-3 text-[15px]">{t('practice.answer')}: <strong className="font-mono font-medium text-ink">{showAnswer(part.answer, part.unit)}</strong></p>
      </details>
    </Card>
  );
}

function ExamBody({ exam: x, track, topics }) {
  const { t, tx } = useT();
  const [all, setAll] = useExams();
  const solved = all[x.id] || NONE;
  const list = topics.flatMap((g) => g.items);
  const i = list.indexOf(x);
  const [prev, next] = [list[i - 1], list[i + 1]];
  const mark = (k) => setAll((s) => ({ ...s, [x.id]: [...new Set([...(s[x.id] || NONE), k])] }));
  return (
    <Page narrow>
      <PageHeader back={{ to: `${track}/exam`, label: t('exam.all') }} eyebrow={t(`exam.topics.${topics.find((g) => g.items.includes(x)).id}`)} title={tx(x.title)} />
      <p className={`${meta} -mt-4 mb-6`}>{t('exam.parts', { done: solved.length, n: x.parts.length })} · {t('exam.minutes', { n: x.minutes })}</p>
      <Paragraphs text={tx(x.ask)} className="text-[17px] leading-[1.75] text-ink" />
      {x.source && <p className="mt-3 text-[14.5px] text-ink-mute">{t('exam.source')}: <a href={x.source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-crimson">{x.source.name}</a>. {t('exam.rewritten')}</p>}
      {x.els && <Card className="mt-6 p-5 flex justify-center"><Schematic els={x.els} alt={tx(x.title)} /></Card>}
      <details className="mt-4 mb-6">
        <summary className="cursor-pointer py-2.5 text-[15px] text-navy hover:text-crimson">{t('exam.hint')}</summary>
        <Paragraphs text={tx(x.hint)} className="text-[15.5px] leading-[1.8] text-ink-soft" />
      </details>
      <p className="mb-3 text-[14px] text-ink-mute">{t('exam.unitHint')}</p>
      <div className="space-y-4">
        {x.parts.map((q, k) => <Part key={q.q.en} part={q} i={k} solved={solved.includes(k)} onSolved={mark} tone={toneOf(track).button} />)}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button to={`${track}/lessons/${x.lesson}`} variant="soft" size="sm">{t('exam.theory')}</Button>
        {x.netlist && <Button to={labLink(x.netlist, x.omega)} variant="soft" size="sm">{t('common.openLab')}</Button>}
      </div>
      <nav className="mt-8 pt-5 border-t border-hairline flex flex-wrap justify-between gap-3">
        {prev ? <Button to={`${track}/exam/${prev.id}`} variant="ghost">← {tx(prev.title)}</Button> : <span />}
        {next && <Button to={`${track}/exam/${next.id}`} variant="ghost">{tx(next.title)} →</Button>}
      </nav>
    </Page>
  );
}

export function ExamPage({ track, topics }) {
  const { id } = useParams();
  const exam = topics.flatMap((g) => g.items).find((x) => x.id === id);
  if (!exam) return <Navigate to={`${track}/exam`} replace />;
  return <ExamBody key={id} exam={exam} track={track} topics={topics} />;
}
