// A plot from graphs.js of the signals, electronics, mathematics, physics, quantum or chip data, worked out live. One slider may change a parameter.
import { useId, useMemo, useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { LAB_GRAPHS } from '../data/chips/graphs-lb.js';
import { HARD_GRAPHS } from '../data/chips/graphs-dh.js';
import { SOC_GRAPHS } from '../data/chips/graphs-sk.js';
import { FINAL_GRAPHS } from '../data/chips/graphs-pa.js';
import { ARCH_GRAPHS } from '../data/chips/graphs-ak.js';
import { MODERN_GRAPHS } from '../data/chips/graphs-al.js';
import { STRUCT_GRAPHS } from '../data/chips/graphs-st.js';
import { C_GRAPHS } from '../data/chips/graphs-ca.js';
import { GRAPHS as SIGNAL_GRAPHS } from '../data/signals/graphs.js';
import { ELLIPSE, GRAPHS as MATH_GRAPHS } from '../data/math/graphs.js';
import { GRAPHS as ELECTRONIC_GRAPHS, BUTTERFLY } from '../data/electronics/graphs.js';
import { GRAPHS as PHYSICS_GRAPHS, ORBITS } from '../data/physics/graphs.js';
import { GRAPHS as QUANTUM_GRAPHS, TUNNEL } from '../data/quantum/graphs.js';
import { Card } from './ui.jsx';
import Plot from './Plot.jsx';
import RichText from './RichText.jsx';

const GRAPHS = { ...SIGNAL_GRAPHS, ...ELECTRONIC_GRAPHS, ...MATH_GRAPHS, ...PHYSICS_GRAPHS, ...QUANTUM_GRAPHS, ...LAB_GRAPHS, ...HARD_GRAPHS, ...SOC_GRAPHS, ...FINAL_GRAPHS, ...ARCH_GRAPHS, ...MODERN_GRAPHS, ...STRUCT_GRAPHS, ...C_GRAPHS };

export default function Graph({ name, caption }) {
  const { tx } = useT();
  const g = GRAPHS[name];
  const id = useId();
  const [k, setK] = useState(g.param?.value);
  const panels = useMemo(() => g.make(k), [g, k]);
  return (
    <figure className="py-2">
      <Card className="px-4 py-4 space-y-3">
        {g.param && (
          <div className="flex flex-wrap items-center gap-x-4 text-[14px]">
            <label htmlFor={id} className="text-ink">{tx(g.param.label)}</label>
            <input id={id} type="range" min={g.param.min} max={g.param.max} step={g.param.step} value={k} onChange={(e) => setK(Number(e.target.value))} className="flex-1 min-w-[160px] h-11 accent-[var(--hv-emerald)]" />
            <output htmlFor={id} className="font-mono text-ink min-w-[56px] text-right">{g.param.show ? g.param.show(k) : k}</output>
          </div>
        )}
        {panels.map((p, i) => <Plot key={i} plain {...p} title={tx(p.title)} series={p.series.map((s) => ({ ...s, name: tx(s.name) }))} />)}
      </Card>
      <figcaption className="mt-2 text-[14px] text-ink-mute"><RichText text={tx(caption)} /></figcaption>
    </figure>
  );
}

/** Home page picture: a square wave and the sum of its first three harmonics. */
export function HarmonicArt() {
  const at = (f) => Array.from({ length: 241 }, (_, i) => `${i ? 'L' : 'M'}${i} ${(60 - 36 * f((i * Math.PI) / 60)).toFixed(1)}`).join('');
  const sum = (x) => (4 / Math.PI) * [1, 3, 5].reduce((s, k) => s + Math.sin(k * x) / k, 0);
  return (
    <svg viewBox="-4 0 248 120" className="w-full max-w-[300px] h-auto" aria-hidden="true" fill="none">
      <path d="M0 60H240" stroke="var(--hv-hairline)" />
      <path d="M0 60V24H60V96H120V24H180V96H240V60" stroke="var(--hv-ink-mute)" strokeWidth="1.2" strokeDasharray="4 4" />
      <path d={at((x) => (4 / Math.PI) * Math.sin(x))} stroke="var(--hv-gold)" strokeWidth="1.4" />
      <path d={at(sum)} stroke="var(--hv-emerald)" strokeWidth="2.4" />
    </svg>
  );
}

/** Home page picture: two inverters in a ring. Their curves meet at two stable points and one unstable point. */
export function ButterflyArt() {
  const line = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${(66 + 108 * x).toFixed(1)} ${(114 - 108 * y).toFixed(1)}`).join('');
  return (
    <svg viewBox="0 0 240 120" className="w-full max-w-[300px] h-auto" aria-hidden="true" fill="none">
      <path d="M66 6V114H174" stroke="var(--hv-hairline)" />
      <path d={line(BUTTERFLY)} stroke="var(--hv-navy-ink)" strokeWidth="2.4" />
      <path d={line(BUTTERFLY.map(([x, y]) => [y, x]))} stroke="var(--hv-gold)" strokeWidth="2.4" />
      <circle cx="66" cy="6" r="4" fill="var(--hv-navy-ink)" />
      <circle cx="174" cy="114" r="4" fill="var(--hv-navy-ink)" />
      <circle cx="120" cy="60" r="4" fill="var(--hv-surface)" stroke="var(--hv-navy-ink)" strokeWidth="1.6" />
    </svg>
  );
}

/** Home page picture: a matrix turns the unit circle into an ellipse; its two eigenvectors keep their direction. */
export function EllipseArt() {
  const at = ([x, y]) => `${(120 + 36 * x).toFixed(1)} ${(60 - 36 * y).toFixed(1)}`;
  const line = (points) => points.map((p, i) => `${i ? 'L' : 'M'}${at(p)}`).join('');
  return (
    <svg viewBox="0 0 240 120" className="w-full max-w-[300px] h-auto" aria-hidden="true" fill="none">
      <path d="M0 60H240M120 0V120" stroke="var(--hv-hairline)" />
      <circle cx="120" cy="60" r="36" stroke="var(--hv-ink-mute)" strokeWidth="1.2" strokeDasharray="4 4" />
      <path d={line(ELLIPSE.curve)} stroke="var(--hv-ink)" strokeWidth="2.4" />
      {ELLIPSE.eigen.map(([from, to]) => <path key={to[0]} d={line([[0, 0], to])} stroke="var(--hv-crimson)" strokeWidth="1.8" />)}
      {ELLIPSE.eigen.map(([from, to]) => [from, to].map((p) => <circle key={p[0]} cx={120 + 36 * p[0]} cy={60 - 36 * p[1]} r="3" fill="var(--hv-crimson)" />))}
    </svg>
  );
}

/** Home page picture: the same planet for equal steps of time, slow far out and fast close in. */
export function OrbitArt() {
  const at = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return (
    <svg viewBox="0 0 240 120" className="w-full max-w-[300px] h-auto" aria-hidden="true" fill="none">
      {ORBITS.sweeps.map((s) => <path key={at(s[0])} d={`M${at(ORBITS.sun)}${s.map((p) => `L${at(p)}`).join('')}Z`} fill="var(--hv-emerald-soft)" stroke="var(--hv-emerald-ink)" strokeWidth="0.8" />)}
      <path d={`${ORBITS.path.map((p, i) => `${i ? 'L' : 'M'}${at(p)}`).join('')}Z`} stroke="var(--hv-emerald-ink)" strokeWidth="2.2" />
      <circle cx={ORBITS.sun[0]} cy={ORBITS.sun[1]} r="5" fill="var(--hv-gold)" />
    </svg>
  );
}

/** Home page picture: a wave with less energy than the wall still comes out on the other side. */
export function TunnelArt() {
  const [l, r] = TUNNEL.wall;
  return (
    <svg viewBox="0 0 240 120" className="w-full max-w-[300px] h-auto" aria-hidden="true" fill="none">
      <rect x={l} y="14" width={r - l} height="92" fill="var(--hv-crimson-soft)" stroke="var(--hv-crimson-ink)" strokeWidth="1.2" />
      <path d="M0 60H240" stroke="var(--hv-hairline)" />
      <path d={TUNNEL.x.map((x, i) => `${i ? 'L' : 'M'}${x} ${(60 - 36 * TUNNEL.y[i]).toFixed(1)}`).join('')} stroke="var(--hv-crimson-ink)" strokeWidth="2.2" />
    </svg>
  );
}
