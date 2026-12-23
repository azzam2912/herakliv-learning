import { Link } from 'react-router-dom';

export default function LinkCard({ to, mark, title, text, tone = 'crimson' }) {
  return (
    <Link to={to} className="bg-surface border border-hairline rounded-lg shadow-hv-sm p-5 flex sm:flex-col gap-4 hover:shadow-hv-md hover:-translate-y-0.5 transition-all duration-150">
      <span aria-hidden="true" className={`w-12 h-12 shrink-0 rounded-md flex items-center justify-center font-jp text-[22px] ${tone === 'navy' ? 'bg-navy-soft text-navy-ink' : 'bg-crimson-soft text-crimson-ink'}`}>{mark}</span>
      <span>
        <span className="block font-serif text-[20px] font-medium leading-tight tracking-tightish text-ink">{title}</span>
        <span className="block mt-1 text-[14.5px] leading-[1.55] text-ink-soft">{text}</span>
      </span>
    </Link>
  );
}
