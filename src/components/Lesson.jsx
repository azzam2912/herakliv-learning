// Lesson page body shared by both tracks: blocks, then the quiz, then done / next.
import { useEffect, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { useDone, useExams, useLast } from '../lib/storage.js';
import { inLevel } from '../lib/levels.js';
import { plain } from '../lib/ruby.js';
import { DRAWINGS } from '../data/circuits/drawings.js';
import { labLink } from '../lib/labLink.js';
import { Button } from './Button.jsx';
import { Card, Page, PageHeader, SpeakButton, Toggle } from './ui.jsx';
import { CheckIcon } from './icons.jsx';
import RichText, { Jp, Tex, useFurigana } from './RichText.jsx';
import Schematic from './Schematic.jsx';
import SimPlot from './SimPlot.jsx';
import { Code, Diagram, Output, Snippet, Wave } from './Hdl.jsx';
import Graph from './Graph.jsx';
import { ANCHOR, jump, TocColumn, TocFold } from './Toc.jsx';

const labTab = (b) => (b.mode === 'time' ? { tab: 'time', t: String(b.tEnd), n: b.nodes.join(' ') } : { tab: 'bode', w1: String(b.w1), w2: String(b.w2), n: b.nodes.join(' ') });

function Fold({ block }) {
  const { t, tx } = useT();
  const [open, setOpen] = useState(block.kind === 'example');
  const challenge = block.kind !== 'proof';
  return (
    <section className={`border rounded-lg px-5 py-4 ${challenge ? 'bg-surface border-hairline shadow-hv-sm' : 'border-hairline'}`}>
      <p className={`font-mono text-[11px] uppercase tracking-widish font-medium mb-1 ${{ challenge: 'text-crimson-ink', proof: 'text-navy-ink', example: 'text-emerald-ink' }[block.kind]}`}>{t(`common.${block.kind}`)}</p>
      <div className="text-ink"><RichText text={tx(block.text)} /></div>
      <Button variant="ghost" size="sm" className="mt-3" aria-expanded={open} onClick={() => setOpen(!open)}>{t(open ? 'common.hide' : challenge ? 'common.showSolution' : 'common.showProof')}</Button>
      {open && <div className="mt-4 pt-4 border-t border-hairline space-y-4 animate-hv-rise">{block.blocks.map((b, i) => <Block key={i} block={b} />)}</div>}
    </section>
  );
}

function Examples({ rows }) {
  const { tx } = useT();
  return rows.map((r) => (
    <div key={r.jp} className="flex items-center gap-3 px-4 py-3">
      <div className="flex-1 min-w-0">
        <Jp text={r.jp} className="text-[21px] leading-[1.9] text-ink" />
        {r.romaji && <p className="font-mono text-[13px] text-ink-mute">{r.romaji}</p>}
        <p className="text-[14.5px] text-ink-soft"><RichText text={tx(r.meaning)} /></p>
      </div>
      <SpeakButton text={plain(r.jp)} />
    </div>
  ));
}

/** A reading paragraph; the translation stays hidden until asked for. */
function Passage({ block }) {
  const { t, tx } = useT();
  const [open, setOpen] = useState(false);
  return (
    <Card className="px-5 py-4">
      <Jp text={block.jp} className="block text-[20px] leading-[2.2] text-ink" />
      <div className="mt-2 flex items-center gap-2">
        <Button variant="ghost" size="sm" aria-expanded={open} onClick={() => setOpen(!open)}>{t(open ? 'common.hide' : 'common.translation')}</Button>
        <SpeakButton text={plain(block.jp)} />
      </div>
      {open && <p className="mt-3 pt-3 border-t border-hairline-soft text-[15px]">{tx(block.text)}</p>}
    </Card>
  );
}

function Block({ block, id }) {
  const { t, tx } = useT();
  switch (block.type) {
    case 'h':
      return <h2 id={id} className={`font-serif text-[23px] font-medium tracking-tightish text-ink pt-6 first:pt-0 ${ANCHOR}`}><RichText text={tx(block.text)} /></h2>;
    case 'p':
      return <p><RichText text={tx(block.text)} /></p>;
    case 'note':
      return (
        <aside className="bg-surface-alt border border-hairline rounded-md px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-widish text-gold-ink font-medium mb-1">{t('common.note')}</p>
          <p><RichText text={tx(block.text)} /></p>
        </aside>
      );
    case 'def':
      return (
        <div className="border-l-2 border-navy bg-surface rounded-r-md px-4 py-3">
          <p className="font-mono text-[11px] uppercase tracking-widish text-navy-ink font-medium mb-1">{t('common.definition')}</p>
          <p><strong className="font-semibold text-ink"><RichText text={tx(block.term)} />.</strong> <RichText text={tx(block.text)} /></p>
        </div>
      );
    case 'math':
      return <div className="space-y-2.5 py-1 text-ink text-[17px]">{block.lines.map((x) => <Tex key={x} block>{x}</Tex>)}</div>;
    case 'list':
      return <ul className="list-disc pl-5 space-y-2 marker:text-ink-mute">{block.items.map((x) => <li key={x.en}><RichText text={tx(x)} /></li>)}</ul>;
    case 'ex':
      return (
        <Card className="divide-y divide-hairline-soft"><Examples rows={block.rows} /></Card>
      );
    case 'g':
      return (
        <Card id={id} className={`divide-y divide-hairline-soft ${ANCHOR}`}>
          <div className="px-4 py-4">
            <h3 className="text-[21px] leading-[1.7] font-medium text-crimson-ink"><RichText text={block.pattern} /></h3>
            <p className="text-[15.5px] text-ink">{tx(block.text)}</p>
            <p className="mt-1 text-[14px] text-ink-mute"><span className="font-mono text-[11px] uppercase tracking-widish mr-2">{t('common.form')}</span><RichText text={block.form} /></p>
            {block.notes.map((n) => <p key={n.en} className="mt-2.5"><RichText text={tx(n)} /></p>)}
          </div>
          <Examples rows={block.rows} />
        </Card>
      );
    case 'read':
      return <Passage block={block} />;
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[15px] border-collapse">
            <thead><tr>{block.head.map((c, i) => <th key={i} scope="col" className="font-medium text-[13px] text-ink-mute border-b border-hairline py-2 pr-4"><RichText text={tx(c)} /></th>)}</tr></thead>
            <tbody>{block.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="border-b border-hairline-soft py-2.5 pr-4 text-ink [word-break:keep-all]"><RichText text={tx(c)} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    case 'drawing': {
      const d = DRAWINGS[block.name];
      return (
        <figure className="py-2">
          <Card className="px-4 py-5 flex justify-center"><Schematic els={d.els} alt={tx(d.alt)} /></Card>
          {(block.caption || d.netlist) && (
            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 text-[14px] text-ink-mute">
              <span>{block.caption && <RichText text={tx(block.caption)} />}</span>
              {d.netlist && <a href={`#${labLink(d.netlist, d.omega)}`} className="inline-flex items-center min-h-[44px] text-navy underline underline-offset-2 hover:text-crimson">{t('common.openLab')}</a>}
            </figcaption>
          )}
        </figure>
      );
    }
    case 'picture':
      return (
        <figure className="py-2">
          <Card className="p-3 overflow-hidden"><img src={`./${block.file}`} alt={tx(block.caption)} loading="lazy" className="block w-full max-w-[640px] mx-auto rounded-md" /></Card>
          <figcaption className="mt-2 text-[14px] text-ink-mute"><RichText text={tx(block.caption)} /></figcaption>
        </figure>
      );
    case 'fold':
      return <Fold block={block} />;
    case 'sim':
      return (
        <figure className="py-2">
          <Card className="px-4 py-4"><SimPlot {...block} /></Card>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-4 text-[14px] text-ink-mute">
            <span><RichText text={tx(block.caption)} /></span>
            <a href={`#${labLink(block.netlist, block.omega, labTab(block))}`} className="inline-flex items-center min-h-[44px] text-navy underline underline-offset-2 hover:text-crimson">{t('common.openLab')}</a>
          </figcaption>
        </figure>
      );
    case 'graph':
      return <Graph {...block} />;
    case 'code':
      return <Code file={block.file} />;
    case 'run':
      return <Output name={block.name} />;
    case 'snip':
      return <Snippet text={block.text} />;
    case 'wave':
      return <Wave {...block} />;
    case 'diagram':
      return <Diagram {...block} />;
    default:
      return null;
  }
}

/** `onAnswer(right)` is called once, when an option is picked. */
export function Question({ item, n, onAnswer }) {
  const { t, tx } = useT();
  const [picked, setPicked] = useState(null);
  const answered = picked !== null;
  return (
    <Card className="p-5">
      <p className="text-[16px] leading-[1.7] text-ink mb-3"><span className="font-mono text-[13px] text-ink-mute mr-2">{n}</span><RichText text={tx(item.q)} /></p>
      <div className="flex flex-col gap-2">
        {item.options.map((o, i) => {
          const state = !answered ? 'idle' : i === item.answer ? 'right' : i === picked ? 'wrong' : 'off';
          return (
            <button key={i} type="button" disabled={answered} onClick={() => { setPicked(i); onAnswer?.(i === item.answer); }}
              className={`text-left min-h-[44px] px-4 py-2 rounded-md border text-[15px] transition-colors ${{
                idle: 'border-hairline bg-surface hover:bg-surface-alt',
                right: 'border-emerald bg-emerald-soft text-emerald-ink',
                wrong: 'border-crimson bg-crimson-soft text-crimson-ink',
                off: 'border-hairline-soft text-ink-mute',
              }[state]}`}>
              <RichText text={tx(o)} />
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {answered && (
          <p className="mt-3 text-[14.5px] text-ink-soft">
            <strong className={picked === item.answer ? 'text-emerald-ink' : 'text-crimson-ink'}>{picked === item.answer ? `✓ ${t('common.right')}.` : `${t('common.wrong')}.`}</strong>{' '}
            <RichText text={tx(item.why)} />
          </p>
        )}
      </div>
    </Card>
  );
}

/** `track` is the URL prefix ("/nihongo", "/circuits", "/electronics", "/chips", "/signals", "/math", "/physics", "/quantum") and also the key prefix for "done". `exams`: the track's exam problems. */
export default function LessonPage({ track, lessons, exams = [] }) {
  const { t, tx } = useT();
  const { id } = useParams();
  const [done, setDone] = useDone();
  const [furigana, setFurigana] = useFurigana();
  const [, setLast] = useLast();
  const i = lessons.findIndex((l) => l.id === id);
  // ?at=s12 (from the grammar index) opens the lesson at that block, after the page's own scroll to top.
  const [params] = useSearchParams();
  const at = params.get('at');
  useEffect(() => {
    if (!at) return undefined;
    const timer = setTimeout(() => jump(at), 60);
    return () => clearTimeout(timer);
  }, [at, id]);
  useEffect(() => { if (i >= 0) setLast((all) => ({ ...all, [track]: id })); }, [i, id, track, setLast]);
  if (i < 0) return <Navigate to={track} replace />;
  const lesson = lessons[i];
  const prev = lessons[i - 1];
  const next = lessons[i + 1];
  const key = `${track}/${id}`;
  const hard = exams.filter((x) => x.lesson === id);
  const sections = [
    ...lesson.blocks.flatMap((b, j) => (b.type === 'h' ? [{ id: `s${j}`, text: plain(tx(b.text)) }] : b.type === 'g' ? [{ id: `s${j}`, text: plain(b.pattern), sub: true }] : [])),
    { id: 'quiz', text: t('common.quiz') },
    ...(hard.length ? [{ id: 'exam', text: t('exam.link') }] : []),
  ];

  return (
    <div key={key} className="xl:grid xl:grid-cols-[minmax(0,1fr)_232px]">
    <Page narrow>
      <PageHeader eyebrow={`${t(`levels.${lesson.level}`)} · ${t('common.lesson', { n: inLevel(lessons, lesson.level).indexOf(lesson) + 1 })}`} title={tx(lesson.title)} lead={<RichText text={tx(lesson.summary)} />}>
        {track === '/nihongo' && <Toggle checked={furigana} onChange={setFurigana}>{t('common.furigana')}</Toggle>}
      </PageHeader>
      <TocFold items={sections} />
      <article className="space-y-4 text-[16px] leading-[1.75] text-ink-soft">
        {lesson.blocks.map((b, j) => <Block key={j} block={b} id={`s${j}`} />)}
        {lesson.lab && <Button to={`/circuits/lab?tab=${lesson.lab}`} variant="soft">{t('common.openLab')}</Button>}
      </article>

      <section className="mt-12">
        <h2 id="quiz" className={`font-serif text-[24px] font-medium tracking-tightish text-ink mb-4 ${ANCHOR}`}>{t('common.quiz')}</h2>
        <div className="space-y-4">{lesson.quiz.map((q, j) => <Question key={j} item={q} n={j + 1} />)}</div>
      </section>

      {hard.length > 0 && (
        <section className="mt-12">
          <h2 id="exam" className={`font-serif text-[24px] font-medium tracking-tightish text-ink mb-3 ${ANCHOR}`}>{t('exam.link')}</h2>
          <ExamList track={track} items={hard} />
        </section>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant={done[key] ? 'soft' : 'primary'} onClick={() => setDone(({ [key]: was, ...rest }) => (was ? rest : { ...rest, [key]: true }))}>
          {done[key] && <CheckIcon size={16} className="text-emerald" />}
          {t(done[key] ? 'common.undone' : 'common.markDone')}
        </Button>
      </div>
      <nav aria-label={t('common.prevNext')} className="mt-10 pt-6 border-t border-hairline grid gap-3 sm:grid-cols-2">
        {[[prev, 'common.prev', ''], [next, 'common.next', 'sm:col-start-2 sm:text-right']].map(([l, label, place]) => l && (
          <Link key={label} to={`${track}/lessons/${l.id}`} className={`px-4 py-3 rounded-md border border-hairline bg-surface hover:bg-surface-alt transition-colors ${place}`}>
            <span className="block text-[13px] text-ink-mute">{t(label)}</span>
            <span className="block mt-0.5 text-[15px] font-medium text-ink">{tx(l.title)}</span>
          </Link>
        ))}
      </nav>
    </Page>
    <TocColumn items={sections} track={track} />
    </div>
  );
}

const NONE = [];

/** Links to exam problems, with how many parts are solved. */
export function ExamList({ track, items }) {
  const { t, tx } = useT();
  const [solved] = useExams();
  return (
    <ul className="border-t border-hairline">
      {items.map((x) => (
        <li key={x.id} className="border-b border-hairline-soft">
          <Link to={`${track}/exam/${x.id}`} className="flex flex-wrap items-baseline justify-between gap-x-5 px-2 py-3 min-h-[44px] hover:bg-surface-alt transition-colors">
            <span className="text-[16px] text-ink">{tx(x.title)}{x.source && <span className="block text-[13.5px] text-ink-mute">{x.source.name}</span>}</span>
            <span className="font-mono text-[12px] text-ink-mute">{t('exam.parts', { done: (solved[x.id] || NONE).length, n: x.parts.length })} · {t('exam.minutes', { n: x.minutes })}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function LessonList({ track, lessons }) {
  const { tx, t } = useT();
  const [done] = useDone();
  return (
    <ol className="space-y-2.5">
      {lessons.map((l, i) => {
        const isDone = done[`${track}/${l.id}`];
        return (
          <li key={l.id}>
            <a href={`#${track}/lessons/${l.id}`} className="grid grid-cols-[44px_1fr_auto] gap-4 items-center px-4 py-3.5 bg-surface border border-hairline-soft rounded-xl hover:border-hairline hover:shadow-hv-sm transition-all duration-150">
              <span className={`w-11 h-11 rounded-md flex items-center justify-center font-mono text-[13px] font-medium ${isDone ? 'bg-emerald-soft text-emerald-ink' : 'bg-surface-alt text-ink-soft'}`}>
                {isDone ? <CheckIcon size={18} /> : String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0">
                <span className="block font-serif text-[18px] font-medium leading-tight tracking-tightish text-ink">{tx(l.title)}</span>
                <span className="block text-[14px] text-ink-soft mt-0.5"><RichText text={tx(l.summary)} /></span>
              </span>
              {isDone && <span className="hidden sm:block font-mono text-[11px] uppercase tracking-widish text-emerald-ink">{t('common.done')}</span>}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
