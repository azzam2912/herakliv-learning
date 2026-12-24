// Small shared pieces: Card, Badge, Logo, Accent, PageHeader, Tabs, Chip, Toggle, SpeakButton.
import { Link } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { canSpeak, speak } from '../lib/speech.js';
import { ArrowIcon, SpeakerIcon } from './icons.jsx';

export function Card({ className = '', ...props }) {
  return <div {...props} className={`bg-surface border border-hairline rounded-lg shadow-hv-sm ${className}`} />;
}

const tones = {
  crimson: 'bg-crimson-soft text-crimson-ink',
  navy: 'bg-navy-soft text-navy-ink',
  gold: 'bg-gold-soft text-gold-ink',
  emerald: 'bg-emerald-soft text-emerald-ink',
  neutral: 'bg-surface-alt text-ink-soft',
};

export function Badge({ tone = 'neutral', children }) {
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-[10.5px] font-medium uppercase tracking-widerish px-2 py-1 rounded-full ${tones[tone]}`}>
      {children}
    </span>
  );
}

/** 回, the first character of 回路 (circuit), drawn as a loop with two open terminals. */
export function Logo({ size = 32 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <path d="M86 34V14H14V86H86V66" fill="none" stroke="var(--hv-crimson)" strokeWidth="10" strokeLinejoin="round" />
      <circle cx="86" cy="36" r="8" fill="var(--hv-crimson)" />
      <circle cx="86" cy="64" r="8" fill="var(--hv-crimson)" />
      <rect x="36" y="36" width="28" height="28" fill="none" stroke="var(--hv-navy)" strokeWidth="10" strokeLinejoin="round" />
    </svg>
  );
}

/** "Plain *accent*" → the accent in italic crimson. */
export function Accent({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i} className="italic text-crimson">{part}</em> : part));
}

export function PageHeader({ eyebrow, title, lead, back, children }) {
  const { t } = useT();
  return (
    <header className="mb-8">
      {back && (
        <Link to={back.to} className="inline-flex items-center gap-1.5 min-h-[44px] text-[13px] text-ink-mute hover:text-ink">
          <ArrowIcon size={14} className="rotate-180" />
          <span className="sr-only">{t('common.back')}: </span>{back.label}
        </Link>
      )}
      {eyebrow && <p className="font-mono text-[11px] uppercase tracking-widish text-crimson-ink font-semibold mt-2">{eyebrow}</p>}
      <h1 className="mt-3 font-serif text-[34px] sm:text-[44px] leading-[1.08] font-medium tracking-tighter text-ink" style={{ textWrap: 'balance' }}>
        <Accent text={title} />
      </h1>
      {lead && <p className="mt-3 text-[15px] leading-[1.6] text-ink-soft max-w-[620px]" style={{ textWrap: 'pretty' }}>{lead}</p>}
      {children}
    </header>
  );
}

export const Page = ({ narrow, children }) => (
  <main id="main" className={`${narrow ? 'max-w-[760px]' : 'max-w-[1100px]'} mx-auto px-5 sm:px-10 py-8 sm:py-12 animate-hv-rise`}>{children}</main>
);

export function SectionTitle({ children, aside }) {
  return (
    <div className="flex items-baseline justify-between gap-4 mb-4">
      <h2 className="font-serif text-[24px] font-medium tracking-tightish text-ink">{children}</h2>
      {aside && <span className="font-mono text-[11px] uppercase tracking-widish text-ink-mute text-right">{aside}</span>}
    </div>
  );
}

export function Chip({ on, className = '', ...props }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      {...props}
      className={`min-h-[44px] sm:min-h-[36px] px-3.5 rounded-full border text-[13px] whitespace-nowrap transition-colors ${
        on ? 'bg-navy text-white border-navy' : 'bg-surface text-ink-soft border-hairline hover:bg-surface-alt hover:text-ink'} ${className}`}
    />
  );
}

/** Exclusive choice; options are [value, label] pairs. */
export function Segmented({ value, onChange, options, label }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-0.5 p-0.5 border border-hairline rounded-md bg-surface">
      {options.map(([v, text]) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`min-h-[44px] sm:min-h-[36px] px-4 rounded-sm text-[13px] font-medium transition-colors ${
            value === v ? 'bg-navy text-white' : 'text-ink-mute hover:text-ink hover:bg-surface-alt'}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ checked, onChange, children }) {
  return (
    <label className="inline-flex items-center gap-2 min-h-[44px] text-[13px] text-ink-soft cursor-pointer select-none">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 accent-[var(--hv-crimson)]" />
      {children}
    </label>
  );
}

export function SpeakButton({ text, className = '' }) {
  const { t } = useT();
  if (!canSpeak) return null;
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      aria-label={`${t('common.listen')}: ${text}`}
      title={t('common.listen')}
      className={`w-11 h-11 shrink-0 inline-flex items-center justify-center rounded-md text-ink-mute hover:text-crimson hover:bg-crimson-soft transition-colors ${className}`}
    >
      <SpeakerIcon size={18} />
    </button>
  );
}
