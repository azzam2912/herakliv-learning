// Documentation-style frame for one track: every lesson in a sidebar, grouped by difficulty.
// On small screens the same list opens as a drawer from a bar under the navbar.
import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { useDone } from '../lib/storage.js';
import { inLevel, levelsOf, toneOf } from '../lib/levels.js';
import { CheckIcon, CrossIcon, MenuIcon } from './icons.jsx';

const TOOLS = {
  '/nihongo': [['grammar', 'grammar.link'], ['jlpt', 'jlpt.link'], ['kana', 'nihongo.kana'], ['phrases', 'nihongo.phrases'], ['conjugation', 'conj.link'], ['words', 'nihongo.words']],
  '/circuits': [['exam', 'exam.link'], ['practice', 'circuits.practice'], ['lab', 'circuits.lab']],
  '/signals': [['exam', 'exam.link'], ['practice', 'signals.practice']],
  '/math': [['exam', 'exam.link'], ['practice', 'math.practice']],
  '/electronics': [['exam', 'exam.link'], ['practice', 'electronics.practice']],
  '/physics': [['exam', 'exam.link'], ['practice', 'physics.practice']],
  '/quantum': [['exam', 'exam.link'], ['practice', 'quantum.practice']],
  '/chips': [['exam', 'exam.link'], ['practice', 'chips.practice'], ['logic', 'chips.logic']],
};

function LessonNav({ track, lessons, onPick }) {
  const { t, tx } = useT();
  const { pathname } = useLocation();
  const [done] = useDone();
  const nav = useRef(null);

  // Keep the open lesson in view inside the list, without moving the page itself.
  useEffect(() => {
    const box = nav.current.parentElement;
    const el = nav.current.querySelector('[aria-current]');
    if (!el) return;
    const [a, b] = [el.getBoundingClientRect(), box.getBoundingClientRect()];
    if (a.top < b.top + 40 || a.bottom > b.bottom - 40) box.scrollTop += a.top - b.top - box.clientHeight / 3;
  }, [pathname]);

  const item = (to, label, isDone) => {
    const on = pathname === to || (to !== track && pathname.startsWith(`${to}/`));
    return (
      <li key={to}>
        <Link to={to} onClick={onPick} aria-current={on ? 'page' : undefined}
          className={`flex items-center justify-between gap-2 px-3 py-1.5 min-h-[44px] lg:min-h-[34px] rounded-md text-[14px] leading-[1.4] transition-colors ${
            on ? `font-medium ${toneOf(track).soft}` : 'text-ink-soft hover:text-ink hover:bg-surface-alt'}`}>
          <span className="min-w-0">{label}</span>
          {isDone && <><CheckIcon size={14} className="shrink-0 text-emerald" /><span className="sr-only">{t('common.done')}</span></>}
        </Link>
      </li>
    );
  };
  const group = (key, title, aside, children) => (
    <section key={key} className="mt-6">
      <h2 className="flex items-baseline justify-between px-3 mb-1.5 text-[14px] font-semibold text-ink">
        {title}{aside && <span className="font-mono text-[12px] font-normal text-ink-mute">{aside}</span>}
      </h2>
      <ul className="space-y-0.5">{children}</ul>
    </section>
  );

  return (
    <nav ref={nav} aria-label={t('common.lessonList')}>
      <ul>{item(track, t('common.overview'))}</ul>
      {levelsOf(track).map((v) => {
        const list = inLevel(lessons, v);
        const isDone = (l) => done[`${track}/${l.id}`];
        return group(v, t(`levels.${v}`), `${list.filter(isDone).length}/${list.length}`,
          list.map((l) => item(`${track}/lessons/${l.id}`, tx(l.title), isDone(l))));
      })}
      {group('tools', t('common.tools'), null, TOOLS[track].map(([path, key]) => item(`${track}/${path}`, t(key))))}
    </nav>
  );
}

export default function TrackLayout({ track, lessons }) {
  const { t, tx } = useT();
  const { pathname } = useLocation();
  const drawer = useRef(null);
  const close = () => drawer.current.close();
  const show = () => {
    drawer.current.showModal();
    drawer.current.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
  };
  const open = lessons.find((l) => pathname === `${track}/lessons/${l.id}`);
  const tool = TOOLS[track].find(([path]) => `${pathname}/`.startsWith(`${track}/${path}/`));
  const here = open ? tx(open.title) : t(tool ? tool[1] : 'common.overview');

  return (
    <div className="max-w-[1440px] mx-auto lg:grid lg:grid-cols-[284px_minmax(0,1fr)]">
      <div className="hidden lg:block border-r border-hairline-soft">
        <div className="sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto pl-7 pr-4 pt-8 pb-12">
          <LessonNav track={track} lessons={lessons} />
        </div>
      </div>

      <div className="lg:hidden sticky top-[69px] z-30 bg-bg border-b border-hairline-soft">
        <button type="button" aria-haspopup="dialog" onClick={show} className="flex w-full items-center gap-3 px-5 sm:px-10 min-h-[48px] text-left text-[14px]">
          <MenuIcon size={18} className="shrink-0 text-ink-mute" />
          <span className="shrink-0 font-medium text-ink">{t('common.lessonList')}</span>
          <span className="truncate text-ink-mute">{here}</span>
        </button>
      </div>
      <dialog ref={drawer} aria-label={t('common.lessonList')} onClick={(e) => { if (e.target === drawer.current) close(); }}
        className="lg:hidden m-0 h-[100dvh] max-h-none w-[320px] max-w-[88vw] bg-bg text-ink overflow-y-auto backdrop:bg-[rgba(26,28,36,0.4)]">
        <div className="px-3 pt-3 pb-10">
          <div className="flex items-center justify-between pl-3 mb-2">
            <p className="font-serif text-[20px] font-medium tracking-tightish">{t('common.lessonList')}</p>
            <button type="button" onClick={close} aria-label={t('common.close')} className="w-11 h-11 flex items-center justify-center rounded-md text-ink-soft hover:bg-surface-alt"><CrossIcon size={18} /></button>
          </div>
          <LessonNav track={track} lessons={lessons} onPick={close} />
        </div>
      </dialog>

      <div className="min-w-0"><Outlet /></div>
    </div>
  );
}
