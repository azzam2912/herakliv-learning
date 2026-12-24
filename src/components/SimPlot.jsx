// Runs a netlist through the simulator and plots it: over time, or gain and phase over frequency.
import { useMemo } from 'react';
import { useT } from '../lib/i18n.jsx';
import { parseNetlist } from '../lib/mna.js';
import { bode, transient } from '../lib/sim.js';
import Plot from './Plot.jsx';

export function useSim({ mode, netlist, nodes, omega = 0, tEnd, w1, w2 }) {
  const list = nodes.join(' ');
  return useMemo(() => {
    const { elements, errors } = parseNetlist(netlist);
    if (errors.length || !list) return null;
    const names = list.split(' ');
    if (mode === 'time') {
      const r = transient(elements, tEnd, { omega });
      return r.error ? r : { x: r.t, series: names.filter((n) => r.nodes[n]).map((n) => ({ name: `v(${n})`, y: r.nodes[n] })) };
    }
    const runs = names.map((n) => bode(elements, n, w1, w2));
    const bad = runs.find((r) => r.error);
    if (bad) return bad;
    const pick = (k) => runs.map((r, i) => ({ name: `v(${names[i]})`, y: r[k] }));
    return { x: runs[0].w, db: pick('db'), phase: pick('phase') };
  }, [mode, netlist, list, omega, tEnd, w1, w2]);
}

export default function SimPlot(props) {
  const { t } = useT();
  const r = useSim(props);
  if (!r) return null;
  if (r.error) return <p className="text-[15px] text-crimson-ink">{t(`lab.err.${r.error}`)}</p>;
  if (props.mode === 'time') return r.series.length > 0 && <Plot x={r.x} series={r.series} xUnit="s" yUnit="V" title={t('plot.time')} />;
  return (
    <div className="space-y-2 w-full min-w-0">
      <Plot x={r.x} series={r.db} logX xUnit="rad/s" yUnit="dB" title={t('plot.gain')} />
      <Plot x={r.x} series={r.phase} logX xUnit="rad/s" yUnit="°" yStep={45} title={t('plot.phase')} />
    </div>
  );
}
