// Renders lesson text: $math$, **bold** and {漢字|かんじ} furigana. Content comes from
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

const TOKEN = /(\$[^$]+\$|\*\*.+?\*\*|(?:\{[^|{}]+\|[^|{}]+\})+)/g;

export default function RichText({ text }) {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part[0] === '$') return <Tex key={i}>{part.slice(1, -1)}</Tex>;
    if (part.startsWith('**')) return <strong key={i} className="font-semibold text-ink"><RichText text={part.slice(2, -2)} /></strong>;
    if (i % 2) return <Jp key={i} text={part} />;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
