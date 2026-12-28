// Source files and their output (chips in /hdl, signals in /dsp), waveforms, diagrams.
import { useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { DIAGRAMS as CHIP_DIAGRAMS } from '../data/chips/diagrams.js';
import { DIAGRAMS as ELECTRONIC_DIAGRAMS } from '../data/electronics/diagrams.js';
import { ALGO_DIAGRAMS } from '../data/math/graphs-ag.js';
import { PROB_DIAGRAMS } from '../data/math/graphs-pr.js';
import { KU_DIAGRAMS } from '../data/quantum/graphs.js';
import { PK_DIAGRAMS } from '../data/quantum/graphs-pk.js';
import { QC_DIAGRAMS } from '../data/quantum/graphs-qc.js';
import { QS_DIAGRAMS } from '../data/quantum/graphs-qs.js';
import { SP_DIAGRAMS } from '../data/quantum/graphs-sp.js';
import { DIAGRAMS as SIGNAL_DIAGRAMS } from '../data/signals/diagrams.js';
import { Button } from './Button.jsx';
import { Card } from './ui.jsx';
import RichText from './RichText.jsx';

const FILES = import.meta.glob(['../../hdl/**/*.{v,sv,svh,pcf,py,sh,tcl,s,c}', '!../../hdl/build/**', '../../hdl/out/*.txt', '../../dsp/**/*.{py,txt}'], { query: '?raw', import: 'default', eager: true });
const folder = (path) => (FILES[`../../dsp/${path}`] === undefined ? 'hdl' : 'dsp');
const read = (path) => FILES[`../../${folder(path)}/${path}`];

const WORDS = 'module endmodule package endpackage import interface endinterface modport class endclass extends virtual function endfunction task endtask new super this return input output inout wire reg logic bit byte int integer unsigned string enum struct packed typedef parameter localparam assign always always_ff always_comb always_latch initial begin end if else case endcase default unique for foreach while repeat forever fork join join_any join_none disable iff posedge negedge or static automatic void rand constraint dist inside with solve before covergroup endgroup coverpoint bins cross assert assume cover property sequence local protected null char const double float int32_t int64_t int8_t long short sizeof uint8_t uint16_t uint32_t uint64_t volatile restrict switch NULL';
const TOKENS = new RegExp(`(//[^\\n]*)|("(?:[^"\\\\\\n]|\\\\.)*")|(\`\\w+)|\\b(${WORDS.split(' ').join('|')})\\b`, 'g');
const PYTHON = new RegExp('(#[^\\n]*)|("(?:[^"\\\\\\n]|\\\\.)*"|\'[^\'\\n]*\')|(@\\w+)|\\b(def|return|for|in|if|elif|else|while|import|from|as|and|or|not|lambda|yield|class|None|True|False|print|range|len|sum|break|continue|assert)\\b', 'g');
const STYLES = [, 'text-ink-mute italic', 'text-emerald-ink', 'text-gold-ink', 'text-navy font-medium'];

function Highlight({ text, tokens = TOKENS }) {
  const out = [];
  let last = 0;
  for (const m of text.matchAll(tokens)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<span key={m.index} className={STYLES[m.slice(1).findIndex(Boolean) + 1]}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  return [...out, text.slice(last)];
}

const PRE = 'overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-[1.65] text-ink whitespace-pre';

export function Snippet({ text }) {
  return <Card className="overflow-hidden"><pre tabIndex={0} className={PRE}><Highlight text={text} /></pre></Card>;
}

export function Code({ file }) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);
  const text = read(file).trimEnd();
  const copy = () => navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }, () => {});
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between gap-3 pl-4 pr-2 py-1 border-b border-hairline-soft bg-surface-alt">
        <a href={`https://github.com/azzam2912/herakliv-learning/blob/main/${folder(file)}/${file}`} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-[44px] sm:min-h-[36px] min-w-0 break-all font-mono text-[13px] text-ink-soft underline underline-offset-2 decoration-hairline hover:text-crimson">{folder(file)}/{file}</a>
        <Button variant="ghost" size="sm" onClick={copy}><span aria-live="polite">{t(copied ? 'chips.copied' : 'chips.copy')}</span></Button>
      </div>
      <pre tabIndex={0} className={PRE}><Highlight text={text} tokens={/\.(py|sh|tcl|s)$/.test(file) ? PYTHON : TOKENS} /></pre>
    </Card>
  );
}

/** What `make <name>` (chips) or `python3 <name>.py` (signals) prints. */
export function Output({ name }) {
  return (
    <div className="rounded-lg overflow-hidden bg-navy-ink text-white">
      <pre tabIndex={0} className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-[1.65] whitespace-pre">
        <span className="opacity-70">$ {folder(`out/${name}.txt`) === 'dsp' ? `python3 ${name}.py` : `make ${name}`}{'\n'}</span>{read(`out/${name}.txt`).trimEnd()}
      </pre>
    </div>
  );
}

const CW = 34; const RH = 36; const HI = 8; const LO = 28;

/** One signal as SVG. p = clock, 0/1 = level, x = unknown, z = floating, = starts a value, . = goes on. */
function trace(wave, labels, y) {
  const out = []; let path = ''; let level = null; let n = 0;
  const cells = [...wave];
  cells.forEach((c, i) => {
    const x = i * CW;
    const kind = c === '.' ? null : c;
    if (cells[0] === 'p') { path += `M${x} ${y + LO}V${y + HI}H${x + CW / 2}V${y + LO}H${x + CW}`; return; }
    if (kind === null) { if (level !== null) path += `H${x + CW}`; return; }
    if (kind === '0' || kind === '1' || kind === 'z') {
      const to = y + (kind === '0' ? LO : kind === '1' ? HI : (HI + LO) / 2);
      path += level === null ? `M${x} ${to}` : `L${x + 4} ${to}`;
      path += `H${x + CW}`; level = to;
      return;
    }
    let end = i + 1;
    while (cells[end] === '.') end++;
    const w = (end - i) * CW;
    out.push(<path key={i} d={`M${x + 3} ${y + HI}H${x + w - 3}L${x + w} ${y + 18}L${x + w - 3} ${y + LO}H${x + 3}L${x} ${y + 18}Z`} fill={kind === 'x' ? 'var(--hv-crimson-soft)' : 'var(--hv-surface-alt)'} stroke="var(--hv-ink-soft)" />);
    out.push(<text key={`t${i}`} x={x + w / 2} y={y + 22.5} textAnchor="middle" fontSize="12" fill="var(--hv-ink)">{kind === 'x' ? 'x' : labels[n++]}</text>);
    level = null;
  });
  return [...out, <path key="line" d={path} fill="none" stroke="var(--hv-navy)" strokeWidth="1.8" strokeLinejoin="round" />];
}

export function Wave({ rows, caption }) {
  const { tx } = useT();
  const left = 14 + 7.6 * Math.max(...rows.map((r) => r.name.length));
  const n = rows[0].wave.length;
  const [W, H] = [left + n * CW + 4, rows.length * RH + 6];
  return (
    <figure className="py-2">
      <Card className="px-4 py-4 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={tx(caption)} className="font-mono block mx-auto">
          {Array.from({ length: n + 1 }, (_, i) => <line key={i} x1={left + i * CW} x2={left + i * CW} y1="2" y2={H - 2} stroke="var(--hv-hairline)" strokeDasharray="2 3" />)}
          {rows.map((r, i) => (
            <g key={r.name}>
              <text x="0" y={i * RH + 23} fontSize="12.5" fill="var(--hv-ink-soft)">{r.name}</text>
              <g transform={`translate(${left} 0)`}>{trace(r.wave, r.labels, i * RH)}</g>
            </g>
          ))}
        </svg>
      </Card>
      <figcaption className="mt-2 text-[14px] leading-[1.6] text-ink-mute"><RichText text={tx(caption)} /></figcaption>
    </figure>
  );
}

const DIAGRAMS = { ...CHIP_DIAGRAMS, ...ELECTRONIC_DIAGRAMS, ...SIGNAL_DIAGRAMS, ...KU_DIAGRAMS, ...QS_DIAGRAMS, ...SP_DIAGRAMS, ...QC_DIAGRAMS, ...PK_DIAGRAMS, ...PROB_DIAGRAMS, ...ALGO_DIAGRAMS };
const FILL = { plain: ['var(--hv-surface)', 'var(--hv-ink-mute)'], gold: ['var(--hv-gold-soft)', 'var(--hv-gold)'], navy: ['var(--hv-navy-soft)', 'var(--hv-navy)'], emerald: ['var(--hv-emerald-soft)', 'var(--hv-emerald)'], area: ['none', 'var(--hv-ink-mute)'] };

export function Diagram({ name, caption }) {
  const { tx } = useT();
  const d = DIAGRAMS[name];
  return (
    <figure className="py-2">
      <Card className="px-4 py-5 overflow-x-auto">
        <svg viewBox={`0 0 ${d.w} ${d.h}`} width={d.w} height={d.h} role="img" aria-label={tx(d.alt)} className="block mx-auto">
          <defs><marker id="tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="var(--hv-ink-soft)" /></marker></defs>
          {d.boxes.map((b, i) => {
            const [x, y, w, h, label, tone = 'plain'] = b;
            const lines = tx(label).split('\n');
            const area = tone === 'area';
            return (
              <g key={i}>
                <rect x={x} y={y} width={w} height={h} rx="8" fill={FILL[tone][0]} stroke={FILL[tone][1]} strokeWidth="1.3" strokeDasharray={area ? '4 4' : undefined} />
                {lines.map((s, j) => <text key={j} x={area ? x + 10 : x + w / 2} y={area ? y + 18 : y + h / 2 + 4.5 + (j - (lines.length - 1) / 2) * 16} textAnchor={area ? 'start' : 'middle'} fontSize={j ? 11.5 : 13} fontWeight={j ? 400 : 500} fill={j || area ? 'var(--hv-ink-mute)' : 'var(--hv-ink)'}>{s}</text>)}
              </g>
            );
          })}
          {(d.arrows || []).map((a, i) => (
            <g key={i}>
              <path d={a.d || `M${a.p.map((q) => q.join(' ')).join('L')}`} fill="none" stroke="var(--hv-ink-soft)" strokeWidth="1.4" markerEnd={a.plain ? undefined : 'url(#tip)'} markerStart={a.both ? 'url(#tip)' : undefined} strokeDasharray={a.dash ? '4 4' : undefined} />
              {a.t && <text x={a.at[0]} y={a.at[1]} fontSize="11.5" textAnchor={a.anchor || 'middle'} fill="var(--hv-ink-soft)">{tx(a.t)}</text>}
            </g>
          ))}
        </svg>
      </Card>
      {caption && <figcaption className="mt-2 text-[14px] leading-[1.6] text-ink-mute"><RichText text={tx(caption)} /></figcaption>}
    </figure>
  );
}

/** The picture on the home card. */
export function WaveArt() {
  return (
    <svg viewBox="0 0 300 116" className="w-full max-w-[290px]" aria-hidden="true">
      {[['p.......', []], ['01..0.1.', []], ['=..=..=.', ['0x2A', '0x2B', '0x2C']]].map(([w, l], i) => <g key={i} transform="translate(14 0)">{trace(w, l, i * RH + 4)}</g>)}
    </svg>
  );
}
