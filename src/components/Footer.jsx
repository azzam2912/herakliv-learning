import { Link } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { Logo } from './ui.jsx';

export default function Footer() {
  const { t } = useT();
  return (
    <footer className="border-t border-hairline-soft px-5 sm:px-10 py-8 text-[13px] text-ink-mute">
      <div className="max-w-[1020px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <Link to="/" className="inline-flex items-center gap-2.5 hover:opacity-80 transition-opacity">
          <Logo size={24} />
          <span className="font-serif text-base text-ink">herakliv learning</span>
        </Link>
        <p>{t('home.privacy')}</p>
      </div>
    </footer>
  );
}
