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
import { DRAWINGS } from '../data/circuits/drawings.js';
import { Button } from '../components/Button.jsx';
import { Accent, Card } from '../components/ui.jsx';
import Schematic from '../components/Schematic.jsx';
import { WaveArt } from '../components/Hdl.jsx';
import { ButterflyArt, EllipseArt, OrbitArt, TunnelArt, HarmonicArt } from '../components/Graph.jsx';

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
        <h2 className="font-serif text-[26px] font-medium tracking-tightish text-ink">{title}</h2>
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
      <section className="bg-hv-aurora px-5 sm:px-10 pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-[1020px] mx-auto">
          <p className="font-mono text-[11px] uppercase tracking-widish text-crimson-ink font-semibold">{t('home.eyebrow')}</p>
          <h1 className="mt-5 mb-4 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-medium tracking-tightest text-ink max-w-[760px]" style={{ textWrap: 'balance' }}>
            <Accent text={t('home.title')} />
          </h1>
          <p className="text-[16px] leading-[1.6] text-ink-soft max-w-[560px]" style={{ textWrap: 'pretty' }}>{t('home.lead')}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/nihongo" size="lg">{t('home.startNihongo')}</Button>
            <Button to="/circuits" size="lg" variant="soft">{t('home.startCircuits')}</Button>
            <Button to="/electronics" size="lg" variant="soft">{t('home.startElectronics')}</Button>
            <Button to="/signals" size="lg" variant="soft">{t('home.startSignals')}</Button>
            <Button to="/math" size="lg" variant="soft">{t('home.startMath')}</Button>
            <Button to="/physics" size="lg" variant="soft">{t('home.startPhysics')}</Button>
            <Button to="/quantum" size="lg" variant="soft">{t('home.startQuantum')}</Button>
            <Button to="/chips" size="lg" variant="soft">{t('home.startChips')}</Button>
          </div>
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-5 sm:px-10 py-10 space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Track track="/nihongo" lessons={NIHONGO_LESSONS} title={t('home.nihongoTitle')} text={t('home.nihongoText')}
            art={<span lang="ja" aria-hidden="true" className="font-jp text-[64px] sm:text-[76px] text-crimson whitespace-nowrap">あ ア 亜</span>} />
          <Track track="/circuits" lessons={CIRCUIT_LESSONS} title={t('home.circuitsTitle')} text={t('home.circuitsText')}
            art={<Schematic els={DRAWINGS.divider.els} alt={tx(DRAWINGS.divider.alt)} className="max-h-[148px]" />} />
          <Track track="/electronics" lessons={ELECTRONIC_LESSONS} title={t('home.electronicsTitle')} text={t('home.electronicsText')} art={<ButterflyArt />} />
          <Track track="/signals" lessons={SIGNAL_LESSONS} title={t('home.signalsTitle')} text={t('home.signalsText')} art={<HarmonicArt />} />
          <Track track="/math" lessons={MATH_LESSONS} title={t('home.mathTitle')} text={t('home.mathText')} art={<EllipseArt />} />
          <Track track="/physics" lessons={PHYSICS_LESSONS} title={t('home.physicsTitle')} text={t('home.physicsText')} art={<OrbitArt />} />
          <Track track="/quantum" lessons={QUANTUM_LESSONS} title={t('home.quantumTitle')} text={t('home.quantumText')} art={<TunnelArt />} />
          <Track track="/chips" lessons={CHIP_LESSONS} title={t('home.chipsTitle')} text={t('home.chipsText')} art={<WaveArt />} />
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
