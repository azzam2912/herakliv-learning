import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { Logo } from './ui.jsx';
import { AtomIcon, CardsIcon, ChipIcon, CircuitIcon, CrossIcon, GlobeIcon, HomeIcon, InverterIcon, KanaIcon, MatrixIcon, MenuIcon, PendulumIcon, WaveIcon } from './icons.jsx';

const NAV_ITEMS = [
  { to: '/', key: 'nav.home', Icon: HomeIcon, active: (p) => p === '/' },
  { to: '/nihongo', key: 'nav.nihongo', Icon: KanaIcon, active: (p) => p.startsWith('/nihongo') },
  { to: '/circuits', key: 'nav.circuits', Icon: CircuitIcon, active: (p) => p.startsWith('/circuits') },
  { to: '/electronics', key: 'nav.electronics', Icon: InverterIcon, active: (p) => p.startsWith('/electronics') },
  { to: '/signals', key: 'nav.signals', Icon: WaveIcon, active: (p) => p.startsWith('/signals') },
  { to: '/math', key: 'nav.math', Icon: MatrixIcon, active: (p) => p.startsWith('/math') },
  { to: '/physics', key: 'nav.physics', Icon: PendulumIcon, active: (p) => p.startsWith('/physics') },
  { to: '/quantum', key: 'nav.quantum', Icon: AtomIcon, active: (p) => p.startsWith('/quantum') },
  { to: '/chips', key: 'nav.chips', Icon: ChipIcon, active: (p) => p.startsWith('/chips') },
  { to: '/review', key: 'nav.review', Icon: CardsIcon, active: (p) => p === '/review' },
];

function LangToggle() {
  const { t, lang, setLang } = useT();
  return (
    <div role="group" aria-label={t('nav.language')} className="flex items-center gap-0.5 p-0.5 border border-hairline rounded-md bg-surface">
      <GlobeIcon size={15} className="text-ink-mute mx-1" />
      {[['id', 'nav.langId'], ['en', 'nav.langEn']].map(([code, name]) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          aria-label={t(name)}
          title={t(name)}
          onClick={() => setLang(code)}
          className={`rounded-sm font-mono text-xs uppercase px-2.5 min-h-[38px] sm:min-h-[30px] transition-colors ${
            lang === code ? 'bg-navy text-white' : 'text-ink-mute hover:text-ink hover:bg-surface-alt'}`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const { t } = useT();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline-soft bg-[rgba(250,247,242,0.92)] backdrop-blur-md">
      <div className={`${/^\/(nihongo|circuits|electronics|chips|signals|math|physics|quantum)/.test(pathname) ? 'max-w-[1440px]' : 'max-w-[1100px]'} mx-auto px-5 sm:px-10 py-3 flex items-center justify-between gap-4`}>
        <Link to="/" className="inline-flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity">
          <Logo size={30} />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[20px] font-medium tracking-tightish text-ink">herakliv</span>
            <span className="font-mono text-[9px] uppercase tracking-widerish text-ink-mute mt-0.5">learning</span>
          </span>
        </Link>

        <nav aria-label={t('nav.menu')} className="hidden lg:flex items-center gap-0.5">
          {NAV_ITEMS.map(({ to, key, Icon, active }) => {
            const on = active(pathname);
            return (
              <Link key={to} to={to} aria-current={on ? 'page' : undefined}
                className={`group flex flex-col items-center gap-1 px-2 xl:px-3 py-1.5 rounded-md min-w-[54px] xl:min-w-[64px] text-[12px] leading-tight whitespace-nowrap hover:bg-surface-alt transition-colors ${on ? 'text-ink font-medium' : 'text-ink-soft hover:text-ink'}`}>
                <Icon size={18} className={on ? 'text-crimson' : 'text-ink-mute group-hover:text-ink-soft'} />
                {t(key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <button type="button" onClick={() => setOpen((v) => !v)} aria-label={t('nav.menu')} aria-expanded={open}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-md text-ink-soft hover:text-ink hover:bg-surface-alt transition-colors">
            {open ? <CrossIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={t('nav.menu')} className="lg:hidden border-t border-hairline bg-bg px-5 py-3">
          {NAV_ITEMS.map(({ to, key, Icon, active }) => {
            const on = active(pathname);
            return (
              <Link key={to} to={to} aria-current={on ? 'page' : undefined} onClick={() => setOpen(false)}
                className={`flex items-center gap-3 text-sm min-h-[44px] hover:text-ink ${on ? 'text-ink font-medium' : 'text-ink-soft'}`}>
                <Icon size={18} className={on ? 'text-crimson' : 'text-ink-mute'} />
                {t(key)}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
