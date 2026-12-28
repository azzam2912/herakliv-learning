import { Link } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { useCards, useDone, useLast } from '../lib/storage.js';
import { dayNumber } from '../lib/srs.js';
import { toneOf } from '../lib/levels.js';
import { DECKS } from '../lib/decks.js';
import { NIHONGO_LESSONS } from '../data/nihongo/lessons.js';
import { CIRCUIT_LESSONS } from '../data/circuits/lessons.js';
import { ELECTRONIC_LESSONS } from '../data/electronics/lessons.js';
import { CHIP_LESSONS } from '../data/chips/lessons.js';
import { SIGNAL_LESSONS } from '../data/signals/lessons.js';
import { MATH_LESSONS } from '../data/math/lessons.js';
import { PHYSICS_LESSONS } from '../data/physics/lessons.js';
import { QUANTUM_LESSONS } from '../data/quantum/lessons.js';
import { JAPANESE, PATH } from '../data/path.js';
import { DRAWINGS } from '../data/circuits/drawings.js';
import { Button } from '../components/Button.jsx';
import { Card } from '../components/ui.jsx';
import Schematic from '../components/Schematic.jsx';
import { WaveArt } from '../components/Hdl.jsx';
import { ButterflyArt, EllipseArt, OrbitArt, TunnelArt, HarmonicArt } from '../components/Graph.jsx';

const LESSONS = {
  '/nihongo': NIHONGO_LESSONS, '/circuits': CIRCUIT_LESSONS, '/electronics': ELECTRONIC_LESSONS, '/signals': SIGNAL_LESSONS,
  '/math': MATH_LESSONS, '/physics': PHYSICS_LESSONS, '/quantum': QUANTUM_LESSONS, '/chips': CHIP_LESSONS,
};
const COURSES = PATH.flatMap((s) => s.courses);

/** One course in the learning order; opens its first unfinished lesson. */
function Course({ course, number }) {
  const { t, tx } = useT();
  const [done] = useDone();
  const { track, levels, title, text, needs } = course;
  const lessons = LESSONS[track].filter((l) => levels.includes(l.level));
  const count = lessons.filter((l) => done[`${track}/${l.id}`]).length;
  const next = lessons.find((l) => !done[`${track}/${l.id}`]) || lessons[0];
  const names = number ? needs.map((id) => tx(COURSES.find((c) => c.id === id).title)) : [];
  return (
    <li>
      <Link to={`${track}/lessons/${next.id}`} className="group flex gap-4 px-4 sm:px-5 py-3.5 min-h-[44px] rounded-lg hover:bg-surface-alt transition-colors">
        {number && <span aria-hidden="true" className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-[13px] ${toneOf(track).soft}`}>{number}</span>}
        <span className="flex-1 min-w-0">
          <span className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="text-[16px] font-medium text-ink group-hover:underline underline-offset-4">{tx(title)}</span>
            <span className="font-mono text-[11px] uppercase tracking-widish text-ink-mute">{t('common.progress', { done: count, total: lessons.length })}</span>
          </span>
          <span className="block mt-0.5 text-[14px] leading-[1.55] text-ink-soft">{tx(text)}</span>
          {names.length > 0 && <span className="block mt-0.5 text-[13px] text-ink-mute">{t('home.needs', { list: names.join(', ') })}</span>}
        </span>
      </Link>
    </li>
  );
}

/** One stage of the learning order, closed until asked for. */
function Stage({ title, text, courses, numbered }) {
  const { t, tx } = useT();
  return (
    <details className="group/stage border-b border-hairline-soft last:border-b-0">
      <summary className="px-4 sm:px-5 min-h-[56px] py-3 flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-lg hover:bg-surface-alt transition-colors">
        <h2 className="font-serif text-[21px] font-medium tracking-tightish text-ink">{tx(title)}</h2>
        <span className="flex items-center gap-3 font-mono text-[12px] text-ink-mute whitespace-nowrap">
          {t('home.courses', { n: courses.length })}
          <span aria-hidden="true" className="transition-transform group-open/stage:rotate-180">↓</span>
        </span>
      </summary>
      <div className="pb-3">
        {text && <p className="px-4 sm:px-5 mb-1 text-[14px] text-ink-soft">{text}</p>}
        <ol>{courses.map((c) => <Course key={c.id} course={c} number={numbered && COURSES.indexOf(c) + 1} />)}</ol>
      </div>
    </details>
  );
}

function Track({ track, lessons, title, text, art }) {
  const { t, tx } = useT();
  const [done] = useDone();
  const [last] = useLast();
  const count = lessons.filter((l) => done[`${track}/${l.id}`]).length;
  // Carry on from the last opened lesson. Before that, offer the full list and assume no level.
  const from = lessons.findIndex((l) => l.id === last[track]);
  const next = from < 0 ? null : lessons.slice(from).find((l) => !done[`${track}/${l.id}`]);
  return (
    <Card className="overflow-hidden flex flex-col">
      <div className="h-44 bg-hv-grid border-b border-hairline-soft flex items-center justify-center overflow-hidden px-6">{art}</div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-serif text-[26px] font-medium tracking-tightish text-ink">{title}</h3>
        <p className="mt-1.5 text-[15px] leading-[1.6] text-ink-soft">{text}</p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-widish text-ink-mute">{t('common.progress', { done: count, total: lessons.length })}</p>
        <div className="mt-2 h-1.5 bg-surface-alt rounded-full overflow-hidden" aria-hidden="true">
          <div className={`h-full rounded-full ${toneOf(track).bar}`} style={{ width: `${(100 * count) / lessons.length}%` }} />
        </div>
        <div className="mt-5 pt-1 flex flex-wrap gap-3">
          {next && <Button to={`${track}/lessons/${next.id}`} variant={toneOf(track).button} className="text-left">{t('home.continue', { title: tx(next.title) })}</Button>}
          <Button to={track} variant={next ? 'soft' : toneOf(track).button}>{t('home.seeAll')}</Button>
        </div>
      </div>
    </Card>
  );
}

export default function Home() {
  const { t, tx } = useT();
  const [cards] = useCards();
  const today = dayNumber();
  const due = DECKS.flatMap((d) => d.cards).filter((c) => cards[c.id]?.due <= today).length;

  return (
    <main id="main">
      <section aria-labelledby="order" className="max-w-[1100px] mx-auto px-5 sm:px-10 pt-10 sm:pt-14">
        <h1 id="order" className="font-serif text-[32px] sm:text-[40px] font-medium tracking-tighter text-ink">{t('home.order')}</h1>
        <Card className="mt-6 p-2 sm:p-3">
          {PATH.map((s) => <Stage key={s.title.en} title={s.title} courses={s.courses} numbered />)}
          <Stage title={JAPANESE.title} text={t('home.parallel')} courses={JAPANESE.courses} />
        </Card>
      </section>

      <div className="max-w-[1100px] mx-auto px-5 sm:px-10 py-10 space-y-6">
        <h2 className="font-serif text-[26px] font-medium tracking-tightish text-ink">{t('home.tracks')}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Track track="/math" lessons={MATH_LESSONS} title={t('home.mathTitle')} text={t('home.mathText')} art={<EllipseArt />} />
          <Track track="/physics" lessons={PHYSICS_LESSONS} title={t('home.physicsTitle')} text={t('home.physicsText')} art={<OrbitArt />} />
          <Track track="/circuits" lessons={CIRCUIT_LESSONS} title={t('home.circuitsTitle')} text={t('home.circuitsText')}
            art={<Schematic els={DRAWINGS.divider.els} alt={tx(DRAWINGS.divider.alt)} className="max-h-[148px]" />} />
          <Track track="/signals" lessons={SIGNAL_LESSONS} title={t('home.signalsTitle')} text={t('home.signalsText')} art={<HarmonicArt />} />
          <Track track="/electronics" lessons={ELECTRONIC_LESSONS} title={t('home.electronicsTitle')} text={t('home.electronicsText')} art={<ButterflyArt />} />
          <Track track="/chips" lessons={CHIP_LESSONS} title={t('home.chipsTitle')} text={t('home.chipsText')} art={<WaveArt />} />
          <Track track="/quantum" lessons={QUANTUM_LESSONS} title={t('home.quantumTitle')} text={t('home.quantumText')} art={<TunnelArt />} />
          <Track track="/nihongo" lessons={NIHONGO_LESSONS} title={t('home.nihongoTitle')} text={t('home.nihongoText')}
            art={<span lang="ja" aria-hidden="true" className="font-jp text-[64px] sm:text-[76px] text-crimson whitespace-nowrap">あ ア 亜</span>} />
        </div>
        <Card className="p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-[21px] font-medium tracking-tightish text-ink">{t('home.dueTitle')}</h2>
            <p className="text-[15px] text-ink-soft mt-0.5">{due ? t('home.due', { n: due }) : t('home.dueNone')}</p>
          </div>
          <Button to="/review" variant={due ? 'primary' : 'soft'}>{t('home.reviewCta')}</Button>
        </Card>
      </div>
    </main>
  );
}
