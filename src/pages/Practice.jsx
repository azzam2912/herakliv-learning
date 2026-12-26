import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { checkAnswer, showAnswer } from '../lib/si.js';
import { levelsOf, toneOf } from '../lib/levels.js';
import { labLink } from '../lib/labLink.js';
import { Button } from '../components/Button.jsx';
import { Card, Chip, Page, PageHeader, Segmented } from '../components/ui.jsx';
import RichText from '../components/RichText.jsx';
import Schematic from '../components/Schematic.jsx';

const inside = (problems, level) => problems.filter((p) => level === 'all' || p.level === level);
const deal = (problems, topic, level) => {
  const pool = inside(problems, level);
  const g = topic === 'random' ? pool[Math.floor(Math.random() * pool.length)] : problems.find((p) => p.id === topic);
  return { ...g.make(Math.random), title: g.title, lesson: g.lesson };
};

/** `problems` are generators: { id, level, lesson, title, make(rng) }, a drawing (`els`) is optional. */
export default function Practice({ track, problems }) {
  const { t, tx } = useT();
  const [level, setLevel] = useState('all');
  const [topic, setTopic] = useState('random');
  const [problem, setProblem] = useState(() => deal(problems, 'random', level));
  const [typed, setTyped] = useState('');
  const [verdict, setVerdict] = useState(null);
  const [steps, setSteps] = useState(false);

  const renew = (next = topic, at = level) => {
    setLevel(at);
    setTopic(next);
    setProblem(deal(problems, next, at));
    setTyped('');
    setVerdict(null);
    setSteps(false);
  };
  const right = verdict === 'right';

  return (
    <Page>
      <PageHeader back={{ to: track, label: t(`nav.${track.slice(1)}`) }} title={t('practice.title')} lead={t({ '/chips': 'chips.practiceLead', '/signals': 'signals.practiceLead', '/math': 'math.practiceLead', '/electronics': 'electronics.practiceLead', '/physics': 'physics.practiceLead', '/quantum': 'quantum.practiceLead' }[track] || 'practice.lead')} />
      {track !== '/chips' && <p className="-mt-3 mb-6 text-[15px] text-ink-soft">{t('practice.harder')} <Link to={`${track}/exam`} className="inline-flex items-center min-h-[44px] text-navy underline underline-offset-2 hover:text-crimson">{t('exam.link')}</Link></p>}
      <div className="mb-4">
        <Segmented value={level} onChange={(v) => renew('random', v)} options={[['all', t('levels.all')], ...levelsOf(track).filter((v) => inside(problems, v).length).map((v) => [v, t(`levels.${v}`)])]} label={t('levels.label')} />
      </div>
      <div role="group" aria-label={t('practice.topic')} className="flex flex-wrap gap-2 mb-8">
        <Chip on={topic === 'random'} onClick={() => renew('random')}>{t('practice.random')}</Chip>
        {inside(problems, level).map((p) => <Chip key={p.id} on={topic === p.id} onClick={() => renew(p.id)}>{tx(p.title)}</Chip>)}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-start">
        <Card className="p-6">
          <p className="font-mono text-[11px] uppercase tracking-widish text-ink-mute">{tx(problem.title)}</p>
          <p className="mt-2 mb-6 text-[18px] leading-[1.6] text-ink"><RichText text={tx(problem.ask)} /></p>
          {problem.els && <div className="flex justify-center"><Schematic els={problem.els} alt={tx(problem.title)} /></div>}
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <form onSubmit={(e) => { e.preventDefault(); if (typed.trim()) setVerdict(checkAnswer(typed, problem.answer, problem.tol)); }}>
              <label htmlFor="answer" className="block text-[14px] text-ink-soft mb-1.5">{t('practice.yourAnswer')}</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input id="answer" value={typed} onChange={(e) => { setTyped(e.target.value); setVerdict(null); }} autoComplete="off" autoCapitalize="none" spellCheck="false"
                    className="w-full h-11 pl-3.5 pr-10 rounded-md border border-hairline bg-bg font-mono text-[16px]" />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[14px] text-ink-mute pointer-events-none">{problem.unit}</span>
                </div>
                <Button type="submit" variant={toneOf(track).button}>{t('practice.check')}</Button>
              </div>
            </form>
            <p aria-live="polite" className={`mt-3 text-[15px] min-h-[24px] ${right ? 'text-emerald-ink' : 'text-crimson-ink'}`}>
              {verdict && `${right ? '✓ ' : ''}${t(`practice.${verdict}`)}`}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {!steps && <Button variant="ghost" size="sm" onClick={() => setSteps(true)}>{t('practice.steps')}</Button>}
              <Button variant={right || steps ? 'primary' : 'ghost'} size="sm" onClick={() => renew()}>{t('practice.newProblem')}</Button>
            </div>
          </Card>
          {steps && (
            <Card className="p-5 animate-hv-rise">
              <ol className="space-y-4 text-[15.5px] text-ink overflow-x-auto">
                {problem.steps.map((s) => <li key={tx(s)}><RichText text={tx(s)} /></li>)}
              </ol>
              <p className="mt-4 pt-3 border-t border-hairline-soft text-[15px]">{t('practice.answer')}: <strong className="font-mono font-medium">{problem.tol === 0 ? String(problem.answer).replace('-', '−') : showAnswer(problem.answer, problem.unit)}</strong></p>
              <div className="mt-3 flex flex-wrap gap-2">
                {problem.netlist && <Button to={labLink(problem.netlist, problem.omega)} variant="soft" size="sm">{t('common.openLab')}</Button>}
                <Button to={`${track}/lessons/${problem.lesson}`} variant="soft" size="sm">{t('practice.theory')}</Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </Page>
  );
}
