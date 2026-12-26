// Button: use everywhere instead of a raw <button class="…">. Pass `to` for a router link.
import { Link } from 'react-router-dom';

const variantClasses = {
  primary: 'bg-crimson text-white border-crimson hover:bg-crimson-ink shadow-hv-btn-crimson',
  navy: 'bg-navy text-white border-navy hover:bg-navy-ink',
  midnight: 'bg-navy-ink text-white border-navy-ink hover:bg-ink',
  gold: 'bg-gold-ink text-white border-gold-ink hover:bg-ink',
  emerald: 'bg-emerald text-white border-emerald hover:bg-emerald-ink',
  ink: 'bg-ink text-white border-ink hover:bg-navy-ink',
  forest: 'bg-emerald-ink text-white border-emerald-ink hover:bg-ink',
  wine: 'bg-crimson-ink text-white border-crimson-ink hover:bg-ink',
  soft: 'bg-surface text-ink border-hairline hover:bg-surface-alt',
  ghost: 'bg-transparent text-ink border-hairline hover:bg-surface-alt',
};

const sizeClasses = {
  sm: 'px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] rounded-md gap-1.5',
  md: 'px-[18px] py-2.5 min-h-[44px] text-sm rounded-md gap-2',
  lg: 'px-6 py-3.5 text-[15px] rounded-lg gap-2',
};

export function Button({ variant = 'primary', size = 'md', to, className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center font-sans font-medium border transition-colors duration-150
    disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  if (to) return <Link to={to} {...props} className={cls}>{children}</Link>;
  return <button type="button" {...props} className={cls}>{children}</button>;
}
