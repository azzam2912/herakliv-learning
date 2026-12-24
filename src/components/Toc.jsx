// "On this page": the sections of the open page. A column on wide screens, a fold on small ones.
import { useEffect, useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import RichText from './RichText.jsx';

/** Add to anything a Toc jumps to, so it lands below the sticky bars. */
export const ANCHOR = 'scroll-mt-[136px] lg:scroll-mt-24';

// Buttons rather than links, because the URL hash belongs to the router.
export const jump = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: 'start' });
};

/** The last section whose heading has scrolled up to the reading line; the last one at the page end. */
function useCurrent(items) {
  const ids = items.map((x) => x.id).join(' ');
  const [current, setCurrent] = useState(items[0]?.id);
  useEffect(() => {
    const list = ids.split(' ');
    const update = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = list.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < 150);
      setCurrent(atEnd ? list.at(-1) : passed.at(-1) ?? list[0]);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [ids]);
  return current;
}

/** `items` are { id, text, sub }; `sub` indents a grammar point under its section. */
export function TocColumn({ items, navy }) {
  const { t } = useT();
  const current = useCurrent(items);
  const on = navy ? 'border-navy text-navy font-medium' : 'border-crimson text-crimson-ink font-medium';
  return (
    <aside className="hidden xl:block">
      <nav aria-label={t('common.onPage')} className="sticky top-[73px] max-h-[calc(100vh-73px)] overflow-y-auto py-12 pr-6">
        <p className="font-mono text-[11px] uppercase tracking-widish text-ink-mute mb-3">{t('common.onPage')}</p>
        <ul className="border-l border-hairline">
          {items.map((x) => (
            <li key={x.id}>
              <button type="button" onClick={() => jump(x.id)} aria-current={current === x.id ? 'location' : undefined}
                className={`block w-full text-left -ml-px border-l-2 leading-[1.45] ${x.sub ? 'pl-7 py-1 text-[13px]' : 'pl-4 py-1.5 text-[13.5px]'} transition-colors ${current === x.id ? on : 'border-transparent text-ink-soft hover:text-ink hover:border-hairline'}`}>
                <RichText text={x.text} />
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export function TocFold({ items }) {
  const { t } = useT();
  return (
    <details className="xl:hidden mb-8 border border-hairline rounded-md bg-surface">
      <summary className="px-4 min-h-[44px] flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[14px] font-medium text-ink">
        {t('common.onPage')}<span aria-hidden="true" className="font-mono text-ink-mute">{items.length} ↓</span>
      </summary>
      <ul className="border-t border-hairline-soft px-4 py-2">
        {items.map((x) => (
          <li key={x.id}><button type="button" onClick={(e) => { e.currentTarget.closest('details').open = false; jump(x.id); }} className={`w-full text-left min-h-[44px] py-2 text-ink-soft hover:text-ink ${x.sub ? 'pl-4 text-[14px]' : 'text-[15px]'}`}><RichText text={x.text} /></button></li>
        ))}
      </ul>
    </details>
  );
}
