import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useT } from '../lib/i18n.jsx';
import { abs, deg, parseNetlist, solve, topology } from '../lib/mna.js';
import { formatSI, parseSI } from '../lib/si.js';
import { DRAWINGS, LAB_PRESETS } from '../data/circuits/drawings.js';
import { Card, Chip, Page, PageHeader, Segmented } from '../components/ui.jsx';
import Schematic from '../components/Schematic.jsx';
import RcResponse from '../components/RcResponse.jsx';
import SimPlot from '../components/SimPlot.jsx';
import { MAX_SERIES } from '../components/Plot.jsx';

const UNITS = { R: 'Ω', L: 'H', C: 'F', V: 'V', I: 'A', G: 'S', H: 'Ω' };
const nameOf = (x) => (x.n || x.t).replace(/[_{}]/g, '').toUpperCase();

// Drawings that show every element of their netlist can be matched to what the user typed.
const DRAWN = Object.values(DRAWINGS).filter((d) => d.netlist).map((d) => ({ d, elements: parseNetlist(d.netlist).elements }))
  .filter(({ d, elements }) => elements.every((e) => 'OK'.includes(e.kind) || d.els.some((x) => x.t && nameOf(x) === e.name.toUpperCase())))
  .map(({ d, elements }) => ({ d, key: topology(elements) }));

/** The drawing with the same layout as `elements`, relabelled with their values. */
function findDrawing(elements) {
  const key = topology(elements);
  const hit = DRAWN.find((x) => x.key === key);
  if (!hit) return null;
  const byName = Object.fromEntries(elements.map((e) => [e.name.toUpperCase(), e]));
  return {
    alt: hit.d.alt,
    els: hit.d.els.map((x) => {
      const e = x.v && x.t && byName[nameOf(x)];
      return e ? { ...x, v: formatSI(e.value, UNITS[e.kind] || '') } : x;
    }),
  };
}

const th = 'text-left font-medium text-[13px] text-ink-mute py-2 pr-4 border-b border-hairline';
const td = 'py-2 pr-4 border-b border-hairline-soft font-mono text-[14px] whitespace-nowrap';

const inputCls = 'w-28 h-11 px-3.5 rounded-md border border-hairline bg-bg font-mono text-[15px]';

function Field({ id, label, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] text-ink-soft mb-1.5">{label}</label>
      <input id={id} inputMode="decimal" autoComplete="off" className={inputCls} {...props} onChange={(e) => props.onChange(e.target.value)} />
    </div>
  );
}

/** Node choice plus the time or frequency plot of the netlist. */
function Curves({ mode, elements, netlist, omega, params }) {
  const { t } = useT();
  const nodes = [...new Set(elements.flatMap((e) => e.nodes))].filter((n) => n !== '0');
  const [picked, setPicked] = useState(() => params.get('n')?.split(' ') || null);
  const [tEnd, setTEnd] = useState(params.get('t') || '10m');
  const [w1, setW1] = useState(params.get('w1') || '1');
  const [w2, setW2] = useState(params.get('w2') || '1M');
  const valid = (picked || []).filter((n) => nodes.includes(n));
  const shown = valid.length ? valid : nodes.slice(-2);
  const toggle = (n) => setPicked(shown.includes(n) ? shown.filter((x) => x !== n) : [...shown, n].slice(-MAX_SERIES));
  const [T, a, b] = [tEnd, w1, w2].map(parseSI);
  const ok = mode === 'time' ? T > 0 : a > 0 && b > a * 1.5 && b / a <= 1e12;
  return (
    <Card className="p-5 space-y-4">
      <div className="flex flex-wrap gap-4">
        {mode === 'time'
          ? <Field id="tend" label={t('lab.duration')} value={tEnd} onChange={setTEnd} />
          : <><Field id="w1" label={t('lab.from')} value={w1} onChange={setW1} /><Field id="w2" label={t('lab.to')} value={w2} onChange={setW2} /></>}
      </div>
      <div role="group" aria-label={t('lab.plotNodes')} className="flex flex-wrap items-center gap-2">
        <span className="text-[13px] text-ink-mute mr-1">{t('lab.plotNodes')}</span>
        {nodes.map((n) => <Chip key={n} on={shown.includes(n)} onClick={() => toggle(n)}><span className="font-mono">{n}</span></Chip>)}
      </div>
      {ok ? <SimPlot mode={mode} netlist={netlist} nodes={shown} omega={mode === 'time' ? omega : 0} tEnd={T} w1={a} w2={b} /> : <p className="text-[15px] text-crimson-ink">{t('lab.err.range')}</p>}
      <p className="text-[13px] text-ink-mute">{t(mode === 'time' ? 'lab.timeNote' : 'lab.bodeNote')}</p>
    </Card>
  );
}

function Solver({ mode }) {
  const { t, tx } = useT();
  const [params] = useSearchParams();
  const [text, setText] = useState(params.get('c') || DRAWINGS.divider.netlist);
  const [omegaText, setOmegaText] = useState(params.get('w') || '0');
  const omega = parseSI(omegaText) > 0 ? parseSI(omegaText) : 0;

  const { elements, errors, result, drawing } = useMemo(() => {
    const parsed = parseNetlist(text);
    return {
      ...parsed,
      result: parsed.errors.length || mode !== 'solver' ? null : solve(parsed.elements, omega),
      drawing: parsed.errors.length ? null : findDrawing(parsed.elements),
    };
  }, [text, omega, mode]);

  const load = (name) => {
    setText(DRAWINGS[name].netlist);
    setOmegaText(String(DRAWINGS[name].omega || 0));
  };
  const show = (z, unit) => (omega ? `${formatSI(abs(z), unit)} ∠ ${formatSI(Number(deg(z).toFixed(1)))}°` : formatSI(z.re, unit));
  const ok = result && !result.error;

  return (
    <>
      <div role="group" aria-label={t('lab.presets')} className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-[13px] text-ink-mute mr-1">{t('lab.presets')}</span>
        {LAB_PRESETS.map(([name, label]) => <Chip key={name} on={text === DRAWINGS[name].netlist} onClick={() => load(name)}>{tx(label)}</Chip>)}
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start">
        <div className="space-y-4">
          <Card className="p-5">
            <label htmlFor="netlist" className="block text-[14px] text-ink-soft mb-1.5">{t('lab.netlist')}</label>
            <textarea id="netlist" value={text} onChange={(e) => setText(e.target.value)} rows={Math.max(7, text.split('\n').length + 1)} spellCheck="false" autoCapitalize="none" autoCorrect="off"
              className="w-full p-3.5 rounded-md border border-hairline bg-bg font-mono text-[15px] leading-[1.7] resize-y" />
            {mode !== 'bode' && <><label htmlFor="omega" className="block text-[14px] text-ink-soft mt-3 mb-1.5">{t('lab.omega')}</label>
            <div className="flex items-center gap-3">
              <input id="omega" value={omegaText} onChange={(e) => setOmegaText(e.target.value)} inputMode="decimal" className="w-28 h-11 px-3.5 rounded-md border border-hairline bg-bg font-mono text-[15px]" />
              <span className="text-[13px] text-ink-mute">{t(mode === 'time' ? 'lab.omegaTime' : 'lab.omegaHint', { f: formatSI(omega / (2 * Math.PI), 'Hz') })}</span>
            </div></>}
          </Card>
          <div className="text-[14px] text-ink-soft px-1">
            <p className="mb-2">{t('lab.help')}</p>
            <dl className="space-y-1.5">
              {t('lab.helpRows').map(([code, what]) => (
                <div key={code} className="flex flex-wrap gap-x-3"><dt className="font-mono text-[13px] text-ink">{code}</dt><dd>{what}</dd></div>
              ))}
            </dl>
            <p className="mt-2">{t('lab.prefixNote')}</p>
          </div>
        </div>

        <div className="space-y-4" aria-live="polite">
          {(errors.length > 0 || result?.error) && (
            <Card className="p-5 border-crimson text-[15px] text-crimson-ink space-y-1">
              {errors.map((e) => <p key={e.line}>{t(`lab.err.${e.code}`, e)}</p>)}
              {result?.error && <p>{t(`lab.err.${result.error}`)}</p>}
            </Card>
          )}
          {drawing && <Card className="p-5 flex justify-center"><Schematic els={drawing.els} alt={tx(drawing.alt)} /></Card>}
          {mode !== 'solver' && !errors.length && elements.length > 0 && <Curves mode={mode} elements={elements} netlist={text} omega={omega} params={params} />}
          {ok && !drawing && <p className="text-[14px] text-ink-mute">{t('lab.noDrawing')}</p>}
          {ok && (
            <Card className="p-5">
              <h2 className="font-serif text-[20px] font-medium mb-2">{t('lab.nodes')}</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {Object.entries(result.nodes).map(([n, z]) => (
                  <span key={n} className="inline-flex items-baseline gap-2 px-3 py-1.5 rounded-md bg-surface-alt font-mono text-[14px]"><span className="text-ink-mute">{n}</span>{show(z, 'V')}</span>
                ))}
              </div>
              <h2 className="font-serif text-[20px] font-medium mb-1">{t('lab.elements')}</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead><tr>{['element', 'voltage', 'current', 'power'].map((k) => <th key={k} scope="col" className={th}>{t(`lab.${k}`)}</th>)}</tr></thead>
                  <tbody>
                    {elements.filter((e) => e.kind !== 'K').map((e) => (
                      <tr key={e.name}>
                        <th scope="row" className={`${td} text-left font-medium`}>{e.name}</th>
                        <td className={td}>{show(result.voltages[e.name], 'V')}</td>
                        <td className={td}>{show(result.currents[e.name], 'A')}</td>
                        <td className={td}>{formatSI(result.power[e.name], 'W')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[13px] text-ink-mute">{t('lab.signNote')} {omega > 0 && t('lab.acNote')}</p>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

export default function Lab() {
  const { t } = useT();
  const [params, setParams] = useSearchParams();
  const tab = ['time', 'bode', 'rc'].includes(params.get('tab')) ? params.get('tab') : 'solver';
  return (
    <Page>
      <PageHeader back={{ to: '/circuits', label: t('nav.circuits') }} title={t('lab.title')} lead={t(tab === 'rc' ? 'lab.rcLead' : 'lab.lead')} />
      <div className="mb-6">
        <Segmented value={tab} onChange={(v) => setParams((old) => { const next = new URLSearchParams(old); next.set('tab', v); return next; }, { replace: true })} options={[['solver', t('lab.solver')], ['time', t('lab.time')], ['bode', t('lab.bode')], ['rc', t('lab.rc')]]} label={t('nav.lab')} />
      </div>
      {tab === 'rc' ? <RcResponse /> : <Solver mode={tab} />}
    </Page>
  );
}
