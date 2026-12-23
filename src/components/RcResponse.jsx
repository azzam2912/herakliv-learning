// Charging curve of a capacitor: one series, one axis, crosshair readout, and a table view.
import { useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { formatSI } from '../lib/si.js';
import { Card } from './ui.jsx';

const W = 640;
const H = 340;
const M = { l: 48, r: 20, t: 20, b: 40 };
const TAUS = 5;

function Slider({ label, value, text, ...props }) {
  return (
    <label className="block">
      <span className="flex justify-between text-[14px] text-ink-soft"><span>{label}</span><span className="font-mono text-ink">{text}</span></span>
      <input type="range" value={value} aria-valuetext={text} {...props} className="w-full h-11 accent-[var(--hv-navy)]" />
    </label>
  );
}

export default function RcResponse() {
  const { t } = useT();
  const [v, setV] = useState(10);
  const [r, setR] = useState(4); // log10 ohms
  const [c, setC] = useState(-4); // log10 farads
  const [cursor, setCursor] = useState(1); // in units of tau

  const R = Number((10 ** r).toPrecision(2));
  const C = Number((10 ** c).toPrecision(2));
  const tau = R * C;
  const vc = (k) => v * (1 - Math.exp(-k));
  const x = (k) => M.l + (k / TAUS) * (W - M.l - M.r);
  const y = (u) => H - M.b - (u / v) * (H - M.t - M.b);
  const path = Array.from({ length: 101 }, (_, i) => (i / 100) * TAUS).map((k, i) => `${i ? 'L' : 'M'}${x(k).toFixed(1)},${y(vc(k)).toFixed(1)}`).join('');
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W;
    setCursor(Math.min(TAUS, Math.max(0, ((px - M.l) / (W - M.l - M.r)) * TAUS)));
  };
  const flip = cursor > TAUS * 0.65;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start">
      <Card className="p-5 space-y-2">
        <Slider label={t('lab.source')} min="1" max="24" step="1" value={v} text={formatSI(v, 'V')} onChange={(e) => setV(Number(e.target.value))} />
        <Slider label="R" min="2" max="6" step="0.05" value={r} text={formatSI(R, 'Ω')} onChange={(e) => setR(Number(e.target.value))} />
        <Slider label="C" min="-8" max="-3" step="0.05" value={c} text={formatSI(C, 'F')} onChange={(e) => setC(Number(e.target.value))} />
        <p className="pt-3 border-t border-hairline-soft text-[15px]">τ = RC = <strong className="font-mono font-medium">{formatSI(tau, 's')}</strong></p>
        <p className="text-[14px] text-ink-mute">{t('lab.rcNote')}</p>
      </Card>

      <Card className="p-5">
        <h2 className="font-serif text-[20px] font-medium mb-2">{t('lab.rcTitle')}</h2>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('lab.rcTitle')} className="w-full h-auto touch-pan-y" onPointerMove={move} onPointerDown={move}>
          {[0, 0.25, 0.5, 0.75, 1].map((f) => (
            <g key={f}>
              <line x1={M.l} x2={W - M.r} y1={y(f * v)} y2={y(f * v)} stroke="var(--hv-hairline)" />
              <text x={M.l - 8} y={y(f * v) + 4} textAnchor="end" fontSize="13" fill="var(--hv-ink-mute)">{Number((f * v).toFixed(2))}</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <text key={k} x={x(k)} y={H - M.b + 20} textAnchor="middle" fontSize="13" fill="var(--hv-ink-mute)">{k ? formatSI(k * tau, 's') : '0'}</text>
          ))}
          <text x={M.l - 8} y={12} textAnchor="end" fontSize="13" fill="var(--hv-ink-mute)">V</text>
          <path d={path} fill="none" stroke="var(--hv-navy)" strokeWidth="2" strokeLinejoin="round" />
          <line x1={x(cursor)} x2={x(cursor)} y1={M.t} y2={H - M.b} stroke="var(--hv-ink-mute)" strokeWidth="1" />
          <circle cx={x(cursor)} cy={y(vc(cursor))} r="5" fill="var(--hv-navy)" stroke="var(--hv-surface)" strokeWidth="2" />
          <g transform={`translate(${x(cursor) + (flip ? -12 : 12)} ${Math.min(y(vc(cursor)) + 26, H - M.b - 28)})`} textAnchor={flip ? 'end' : 'start'} fontSize="14" fill="var(--hv-ink)">
            <text fontWeight="600">{formatSI(vc(cursor), 'V')}</text>
            <text y="18" fill="var(--hv-ink-soft)">{formatSI(cursor * tau, 's')} ({cursor.toFixed(2)}τ)</text>
          </g>
        </svg>
        <div className="overflow-x-auto mt-4">
          <table className="w-full border-collapse text-[14px]">
            <thead><tr>{[t('lab.time'), t('lab.voltage'), t('lab.percent')].map((h) => <th key={h} scope="col" className="text-left font-medium text-[13px] text-ink-mute py-1.5 border-b border-hairline">{h}</th>)}</tr></thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((k) => (
                <tr key={k} className="font-mono">
                  <td className="py-1.5 border-b border-hairline-soft">{k}τ = {formatSI(k * tau, 's')}</td>
                  <td className="py-1.5 border-b border-hairline-soft">{formatSI(vc(k), 'V')}</td>
                  <td className="py-1.5 border-b border-hairline-soft">{(100 * (1 - Math.exp(-k))).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
