// Circuit drawing from a list of elements in grid units (see data/circuits/drawings.js).
//   two-terminal { k, a, b, t, v, side }: R L C V AC I S (switch) W (wire) box
//   { k: 'dot' | 'term' | 'gnd', at, t }, { k: 'i', at, dir: r|l|u|d, t } current arrow,
//   { k: 'v', a, b, t } voltage marks, { k: 'loop', at, t }, { k: 'O', at } op-amp
//   (inputs − at `at`, + one unit below, output at +2, +0.5).

const U = 46;
const CHAR = 7.4; // rough width of one label character, only used for the viewBox

const splitSub = (t) => {
  const m = /^([^_]+)_(?:\{([^}]+)\}|(.))$/.exec(t);
  return m ? [m[1], m[2] || m[3]] : [t, ''];
};

const Name = ({ t }) => {
  const [base, sub] = splitSub(t);
  const symbol = /^[A-Za-z]/.test(base);
  return (
    <>
      <tspan fontFamily={symbol ? 'Newsreader, serif' : undefined} fontStyle={symbol ? 'italic' : undefined} fontSize={symbol ? 16 : 13}>{base}</tspan>
      {sub && <tspan fontSize="11" dy="4">{sub}</tspan>}
    </>
  );
};

const SYMBOLS = {
  R: { half: 22, draw: () => <polyline points="-22,0 -18,-7 -11,7 -4,-7 3,7 10,-7 17,7 22,0" /> },
  L: { half: 24, draw: () => <path d="M-24,0 a6,7 0 0 1 12,0 a6,7 0 0 1 12,0 a6,7 0 0 1 12,0 a6,7 0 0 1 12,0" /> },
  C: { half: 4, draw: () => <path d="M-4,-13 V13 M4,-13 V13" /> },
  S: { half: 14, draw: () => <><circle cx="-14" cy="0" r="2.5" /><circle cx="14" cy="0" r="2.5" /><path d="M-12,-1 L11,-13" /></> },
  box: { half: 34, draw: () => <rect x="-34" y="-14" width="68" height="28" rx="3" /> },
  V: { half: 16, draw: (vertical) => <><circle r="16" /><path d="M-11,0 h8 M-7,-4 v8" /><path d={vertical ? 'M7,-4 v8' : 'M3,0 h8'} /></> },
  AC: { half: 16, draw: (vertical) => <><circle r="16" /><path transform={vertical ? 'rotate(-90)' : undefined} d="M-8,0 q4,-9 8,0 t8,0" /></> },
  I: { half: 16, draw: () => <><circle r="16" /><path d="M-9,0 H8 M3,-5 L9,0 L3,5" /></> },
};
const DIR = { r: 0, d: 90, l: 180, u: 270 };

export default function Schematic({ els, alt, className = '' }) {
  const xs = els.flatMap((e) => (e.at ? [e.at[0]] : [e.a[0], e.b[0]]));
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  const grow = (x1, y1, x2 = x1, y2 = y1) => {
    box[0] = Math.min(box[0], x1); box[1] = Math.min(box[1], y1);
    box[2] = Math.max(box[2], x2); box[3] = Math.max(box[3], y2);
  };
  const shapes = [];
  const labels = [];
  const label = (key, x, y, anchor, t, v) => {
    const n = (t ? splitSub(t).join('').length : 0) + (v ? v.length + 1 : 0);
    const width = n * CHAR;
    const x1 = anchor === 'start' ? x : anchor === 'end' ? x - width : x - width / 2;
    grow(x1, y - 14, x1 + width, y + 6);
    labels.push(
      <text key={key} x={x} y={y} textAnchor={anchor} fontSize="13" fontFamily="Geist, sans-serif" fill="var(--hv-ink)">
        {t && <Name t={t} />}
        {v && <tspan dx={t ? 6 : 0} dy={t && splitSub(t)[1] ? -4 : 0} fill="var(--hv-ink-soft)">{v}</tspan>}
      </text>,
    );
  };

  els.forEach((e, i) => {
    if (e.at) {
      const [x, y] = [e.at[0] * U, e.at[1] * U];
      grow(x - 6, y - 6, x + 6, y + 6);
      if (e.k === 'dot') {
        shapes.push(<circle key={i} cx={x} cy={y} r="3.5" fill="var(--hv-ink)" stroke="none" />);
        if (e.t) label(`l${i}`, x, y - 11, 'middle', e.t);
      } else if (e.k === 'term') {
        shapes.push(<circle key={i} cx={x} cy={y} r="4" fill="var(--hv-surface)" />);
        if (e.t) label(`l${i}`, x + (e.at[0] === minX ? -10 : 10), y + 4, e.at[0] === minX ? 'end' : 'start', e.t);
      } else if (e.k === 'gnd') {
        shapes.push(<path key={i} d={`M${x},${y} v10 m-10,0 h20 m-16,5 h12 m-8,5 h4`} />);
        grow(x - 10, y, x + 10, y + 22);
      } else if (e.k === 'i') {
        shapes.push(<path key={i} transform={`translate(${x} ${y}) rotate(${DIR[e.dir]})`} d="M-6,-6 L6,0 L-6,6 Z" fill="var(--hv-crimson)" stroke="none" />);
        if (e.dir === 'r' || e.dir === 'l') label(`l${i}`, x, y - 12, 'middle', e.t);
        else label(`l${i}`, x + 12, y + 5, 'start', e.t);
      } else if (e.k === 'loop') {
        shapes.push(<g key={i} transform={`translate(${x} ${y})`} stroke="var(--hv-crimson)"><path d="M-15,13 A20,20 0 1 1 15,13" /><path d="M21,8 L14.5,14.5 L23,17" /></g>);
        label(`l${i}`, x, y + 5, 'middle', e.t);
      } else if (e.k === 'O') {
        shapes.push(
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d={`M0,0 H18 M0,${U} H18 M18,${-U * 0.45} V${U * 1.45} L${U * 2 - 14},${U / 2} Z M${U * 2 - 14},${U / 2} H${U * 2}`} />
            <path d={`M24,0 h8 M24,${U} h8 M28,${U - 4} v8`} strokeWidth="1.4" />
          </g>,
        );
        grow(x, y - U * 0.5, x + 2 * U, y + U * 1.5);
      }
      return;
    }

    const [ax, ay, bx, by] = [e.a[0] * U, e.a[1] * U, e.b[0] * U, e.b[1] * U];
    const [mx, my] = [(ax + bx) / 2, (ay + by) / 2];
    grow(Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by));
    if (e.k === 'W') {
      shapes.push(<path key={i} d={`M${ax},${ay} L${bx},${by}`} />);
      return;
    }
    if (e.k === 'v') {
      label(`p${i}`, ax, ay + 5, 'middle', '+');
      label(`m${i}`, bx, by + 5, 'middle', '−');
      label(`l${i}`, mx, my + 5, 'middle', e.t);
      return;
    }
    const sym = SYMBOLS[e.k];
    const vertical = Math.abs(by - ay) > Math.abs(bx - ax);
    const half = Math.hypot(bx - ax, by - ay) / 2;
    const angle = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
    shapes.push(
      <g key={i} transform={`translate(${mx} ${my}) rotate(${angle})`}>
        <path d={`M${-half},0 H${-sym.half} M${sym.half},0 H${half}`} />
        {sym.draw(vertical)}
      </g>,
    );
    if (vertical) {
      const left = e.a[0] === minX && minX !== maxX;
      const off = 'VACI'.includes(e.k) && e.k !== 'C' ? 24 : e.k === 'C' ? 20 : 16;
      const x = mx + (left ? -off : off);
      const anchor = left ? 'end' : 'start';
      grow(mx - 18, my, mx + 18, my);
      if (e.t) label(`t${i}`, x, e.v ? my - 3 : my + 5, anchor, e.t);
      if (e.v) label(`v${i}`, x, my + 15, anchor, null, e.v);
    } else {
      label(`t${i}`, mx, e.side === -1 ? my + 27 : my - (e.k === 'V' ? 24 : 16), 'middle', e.t, e.v);
    }
  });

  const pad = 10;
  const [w, h] = [box[2] - box[0] + 2 * pad, box[3] - box[1] + 2 * pad];
  return (
    <svg role="img" aria-label={alt} viewBox={`${box[0] - pad} ${box[1] - pad} ${w} ${h}`} width={w} height={h} className={`max-w-full h-auto ${className}`}>
      <g fill="none" stroke="var(--hv-ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{shapes}</g>
      {labels}
    </svg>
  );
}
