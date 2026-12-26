// Line chart for simulations: one y axis, crosshair readout for every series, table underneath.
// `stem` series are discrete: one line per sample, null where there is none. Lines break at null.
// `equal` holds the x value at the centre and gives both axes the same scale, for closed curves (x may go back and forth).
// Series get a colour and a dash pattern in fixed order, so identity never rests on colour alone.
import { useEffect, useRef, useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { formatSI } from '../lib/si.js';

const STYLE = [['var(--hv-navy)', ''], ['var(--hv-crimson)', '7 4'], ['var(--hv-gold)', '2 4'], ['var(--hv-emerald)', '10 3 2 3']];
export const MAX_SERIES = STYLE.length;
const M = { l: 58, r: 14, t: 24, b: 34 };

/** Round tick positions covering [lo, hi]. */
export function ticks(lo, hi, n = 5) {
  const raw = (hi - lo) / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((k) => k >= raw * 0.999);
  const out = [];
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return out;
}

export default function Plot({ x, series, xUnit, yUnit, logX = false, title, yStep, xName = logX ? 'ω' : 't', range, equal, plain = false }) {
  const { t } = useT();
  const box = useRef(null);
  const [W, setW] = useState(600);
  const [at, setAt] = useState(null);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, e.contentRect.width)));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);
  const H = W < 480 ? 240 : 300;

  const all = series.flatMap((s) => s.y).filter((v) => v !== null);
  let lo = Math.min(...all); let hi = Math.max(...all);
  if (!logX) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
  if (hi - lo < 1e-12 * Math.max(1, Math.abs(hi))) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.06; if (lo < 0 || logX) lo -= pad; hi += pad;
  if (range) [lo, hi] = range;
  const half = ((hi - lo) / (H - M.t - M.b)) * (W - M.l - M.r) / 2;
  const [x1, x2] = equal === undefined ? [x[0], x[x.length - 1]] : [equal - half, equal + half];
  const fx = logX ? Math.log10 : (u) => u;
  const px = (u) => M.l + ((fx(u) - fx(x1)) / (fx(x2) - fx(x1))) * (W - M.l - M.r);
  const py = (v) => H - M.b - ((v - lo) / (hi - lo)) * (H - M.t - M.b);
  const every = yStep && yStep * 2 ** Math.max(0, Math.ceil(Math.log2((hi - lo) / yStep / 6)));
  const yTicks = yStep
    ? Array.from({ length: Math.max(0, Math.floor(hi / every) - Math.ceil(lo / every) + 1) }, (_, k) => (Math.ceil(lo / every) + k) * every)
    : ticks(lo, hi);
  const decades = logX && Array.from({ length: 20 }, (_, i) => 10 ** (i - 6)).filter((d) => d >= x1 * 0.999 && d <= x2 * 1.001);
  const skip = logX ? Math.ceil(decades.length / (W / 80)) : 1;
  const fine = logX && decades.length < 3 && Array.from({ length: 60 }, (_, i) => [1, 2, 5][i % 3] * 10 ** (Math.floor(i / 3) - 6)).filter((d) => d >= x1 * 0.999 && d <= x2 * 1.001);
  const xTicks = logX ? fine || decades.filter((_, i) => i % skip === 0) : ticks(x1, x2, W < 480 ? 3 : 6);
  const short = (v, d) => String(Number(v.toPrecision(d))).replace('-', '−');
  const num = (v, u) => (v === null ? '·' : plain ? `${short(Math.abs(v) < 1e-9 ? 0 : v, 4)}${u ? ` ${u}` : ''}` : ['dB', '°'].includes(u) ? `${String(Number(v.toFixed(2))).replace('-', '−')}${u === '°' ? '' : ' '}${u}` : formatSI(v, u));
  const tick = (v) => (plain ? short(v, 4) : ['dB', '°'].includes(yUnit) ? String(Number(v.toPrecision(4))).replace('-', '−') : formatSI(v, '', 3));

  const nearest = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (((e.clientX - r.left) / r.width) * W - M.l) / (W - M.l - M.r)));
    setAt(Math.round(f * (x.length - 1)));
  };
  const key = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, PageUp: 20, PageDown: -20 }[e.key];
    if (!step) return;
    e.preventDefault();
    setAt((i) => Math.min(x.length - 1, Math.max(0, (i ?? 0) + step)));
  };
  const i = at === null ? null : Math.min(at, x.length - 1);
  const rows = Array.from({ length: 11 }, (_, k) => Math.round((k * (x.length - 1)) / 10));
  const swatch = (n) => <svg width="26" height="8" aria-hidden="true" className="shrink-0"><path d="M1,4 H25" stroke={STYLE[n][0]} strokeWidth="2.5" strokeDasharray={STYLE[n][1]} /></svg>;
  const cell = 'py-1.5 pr-4 border-b border-hairline-soft whitespace-nowrap text-left';

  return (
    <div ref={box} className="w-full min-w-0 text-ink">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="text-[14px] font-medium">{title}</p>
        {i !== null && <p className="font-mono text-[13px] text-ink-mute">{xName} = {plain ? num(x[i], xUnit) : formatSI(x[i], xUnit, 4)}</p>}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-1 min-h-[22px] text-[13px] text-ink-soft">
        {series.map((s, n) => (
          <li key={s.name} className="inline-flex items-center gap-1.5">{swatch(n)}{s.name}{i !== null && <strong className="font-mono font-medium text-ink">{num(s.y[i], yUnit)}</strong>}</li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={title} tabIndex={0} onKeyDown={key} onPointerMove={nearest} onPointerDown={nearest} className="block w-full h-auto touch-pan-y">
        <g fontSize="12" fill="var(--hv-ink-mute)" fontFamily="Geist Mono, monospace">
          {yTicks.map((v) => (
            <g key={v}>
              <line x1={M.l} x2={W - M.r} y1={py(v)} y2={py(v)} stroke="var(--hv-hairline)" strokeWidth={v === 0 ? 2 : 1} />
              <text x={M.l - 8} y={py(v) + 4} textAnchor="end">{tick(v)}</text>
            </g>
          ))}
          {xTicks.map((u) => <text key={u} x={px(u)} y={H - M.b + 20} textAnchor={px(u) > W - M.r - 24 ? 'end' : 'middle'}>{plain ? tick(u) : formatSI(u, '')}</text>)}
          <text x={M.l - 8} y={12} textAnchor="end">{yUnit}</text>
          <text x={W - M.r} y={H - 2} textAnchor="end">{xUnit || xName}</text>
        </g>
        {series.map((s, n) => (s.stem ? (
          <g key={s.name} stroke={STYLE[n][0]} fill={STYLE[n][0]}>
            {s.y.map((v, k) => v !== null && <g key={k}><line x1={px(x[k])} x2={px(x[k])} y1={py(Math.min(hi, Math.max(lo, 0)))} y2={py(v)} strokeWidth="1.8" /><circle cx={px(x[k])} cy={py(v)} r="3.2" /></g>)}
          </g>
        ) : (
          <path key={s.name} d={s.y.map((v, k) => v === null ? '' : `${k && s.y[k - 1] !== null ? 'L' : 'M'}${px(x[k]).toFixed(1)},${py(v).toFixed(1)}`).join('')} fill="none" stroke={STYLE[n][0]} strokeWidth="2" strokeDasharray={STYLE[n][1]} strokeLinejoin="round" />
        )))}
        {i !== null && (
          <g>
            <line x1={px(x[i])} x2={px(x[i])} y1={M.t} y2={H - M.b} stroke="var(--hv-ink-mute)" />
            {series.map((s, n) => s.y[i] !== null && <circle key={s.name} cx={px(x[i])} cy={py(s.y[i])} r="4.5" fill={STYLE[n][0]} stroke="var(--hv-surface)" strokeWidth="2" />)}
          </g>
        )}
      </svg>
      <details className="text-[13px] text-ink-soft">
        <summary className="cursor-pointer min-h-[44px] flex items-center hover:text-ink">{t('plot.table')}</summary>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-mono">
            <thead><tr><th scope="col" className={cell}>{xName}</th>{series.map((s) => <th key={s.name} scope="col" className={cell}>{s.name}</th>)}</tr></thead>
            <tbody>{rows.map((k) => <tr key={k}><td className={cell}>{plain ? num(x[k], xUnit) : formatSI(x[k], xUnit)}</td>{series.map((s) => <td key={s.name} className={cell}>{num(s.y[k], yUnit)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
