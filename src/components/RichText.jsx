// Renders lesson text: ‹code›, [text](url) (https:, or #/ for a page of this site), $math$, $$math on its own line$$, **bold** and {漢字|かんじ} furigana. Content comes from
// src/data only, never from users, so the KaTeX output needs no sanitising.
import { Fragment } from 'react';
import katex from 'katex';
import { parseRuby } from '../lib/ruby.js';
import { useStored } from '../lib/storage.js';

export function Tex({ children, block = false }) {
  const html = katex.renderToString(children, { displayMode: block, throwOnError: false, strict: 'ignore' });
  return <span className={block ? 'block' : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
}

export const useFurigana = () => useStored('hl_furigana', true);

/** Japanese text with optional furigana. */
export function Jp({ text, className = '' }) {
  const [furigana] = useFurigana();
  return (
    <span lang="ja" className={`font-jp ${className}`}>
      {parseRuby(text).map((p, i) => (p.rt && furigana
        ? <ruby key={i}>{p.base}<rt>{p.rt}</rt></ruby>
        : <Fragment key={i}>{p.base}</Fragment>))}
    </span>
  );
}

const TOKEN = /(‹[^›]+›|\[[^\]]+\]\((?:https:|#\/)[^)]+\)|\$\$[^$]+\$\$|\$[^$]+\$|\*\*.+?\*\*|(?:\{[^|{}]+\|[^|{}]+\})+)/g;

export default function RichText({ text }) {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part[0] === '‹') return <code key={i} className="font-mono text-[0.88em] px-1 py-0.5 rounded-sm bg-surface-alt text-ink [overflow-wrap:anywhere]">{part.slice(1, -1)}</code>;
    if (part[0] === '[' && i % 2) {
      const [, label, url] = /^\[(.+)\]\((.+)\)$/.exec(part);
      const away = url[0] === '#' ? {} : { target: '_blank', rel: 'noreferrer' };
      return <a key={i} href={url} {...away} className="underline underline-offset-2 decoration-hairline hover:text-crimson">{label}</a>;
    }
    if (part.startsWith('$$')) return <span key={i} className="block py-2 overflow-x-auto overflow-y-hidden text-ink"><Tex>{`\\displaystyle ${part.slice(2, -2)}`}</Tex></span>;
    if (part[0] === '$') return <Tex key={i}>{part.slice(1, -1)}</Tex>;
    if (part.startsWith('**')) return <strong key={i} className="font-semibold text-ink"><RichText text={part.slice(2, -2)} /></strong>;
    if (i % 2) return <Jp key={i} text={part} />;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
