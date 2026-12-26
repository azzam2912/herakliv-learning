import { Link } from 'react-router-dom';

const TONES = { crimson: 'bg-crimson-soft text-crimson-ink', navy: 'bg-navy-soft text-navy-ink', midnight: 'bg-navy-soft text-navy-ink', gold: 'bg-gold-soft text-gold-ink', emerald: 'bg-emerald-soft text-emerald-ink', ink: 'bg-surface-alt text-ink', forest: 'bg-emerald-soft text-emerald-ink', wine: 'bg-crimson-soft text-crimson-ink' };

export default function LinkCard({ to, mark, title, text, tone = 'crimson' }) {
  return (
    <Link to={to} className="bg-surface border border-hairline rounded-lg shadow-hv-sm p-5 flex sm:flex-col gap-4 hover:shadow-hv-md hover:-translate-y-0.5 transition-all duration-150">
      <span aria-hidden="true" className={`w-12 h-12 shrink-0 rounded-md flex items-center justify-center font-jp text-[22px] ${TONES[tone]}`}>{mark}</span>
      <span>
        <span className="block font-serif text-[20px] font-medium leading-tight tracking-tightish text-ink">{title}</span>
        <span className="block mt-1 text-[14.5px] leading-[1.55] text-ink-soft">{text}</span>
      </span>
    </Link>
  );
}
