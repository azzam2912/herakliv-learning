// Truth table and shortest form of a Boolean expression, and a comparison with a second one.
import { useState } from 'react';
import { useT } from '../lib/i18n.jsx';
import { minimise, parseLogic, showTerms, truthTable } from '../lib/logic.js';
import { Card, Chip, Page, PageHeader } from '../components/ui.jsx';

const MAX = 5;
const PRESETS = [['sel', '(s & a) | (~s & b)', '(a | ~s) & (b | s)'], ['majority', 'a & b | c & (a ^ b)', 'a & b | c & (a | b)'], ['xor', 'a ^ b ^ c', ''], ['bug', 'a & (b | c)', 'a & b | c']];
const tryParse = (text) => { try { return parseLogic(text); } catch (e) { return { error: e.code, at: e.at }; } };

function Field({ id, label, value, onChange, result }) {
  const { t } = useT();
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] text-ink-soft mb-1.5">{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck="false"
        className="w-full h-11 px-3.5 rounded-md border border-hairline bg-surface font-mono text-[16px]" />
      {result?.error && <p role="status" className="mt-1.5 text-[14px] text-crimson-ink">{t(`chips.err.${result.error}`, { at: result.at })}</p>}
    </div>
  );
}

export default function Logic() {
  const { t } = useT();
  const [one, setOne] = useState(PRESETS[0][1]);
  const [two, setTwo] = useState(PRESETS[0][2]);
  const a = tryParse(one);
  const b = two.trim() ? tryParse(two) : null;
  const ok = !a.error && !b?.error;
  const vars = ok ? [...new Set([...a.vars, ...(b?.vars || [])])].sort() : [];
  const fits = ok && vars.length <= MAX;
  const ya = fits ? truthTable(a.f, vars) : [];
  const yb = fits && b ? truthTable(b.f, vars) : null;
  const differ = yb ? ya.findIndex((x, r) => x !== yb[r]) : -1;
  const bits = (r) => vars.map((_, k) => (r >> (vars.length - 1 - k)) & 1);
  const cell = 'py-1.5 px-3 text-center border-b border-hairline-soft';

  return (
    <Page>
      <PageHeader back={{ to: '/chips', label: t('nav.chips') }} title={t('chips.logicTitle')} lead={t('chips.logicLead')} />
      <div role="group" aria-label={t('lab.presets')} className="flex flex-wrap gap-2 mb-6">
        {PRESETS.map(([k, x, y]) => <Chip key={k} on={one === x && two === y} onClick={() => { setOne(x); setTwo(y); }}>{t(`chips.presets.${k}`)}</Chip>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field id="expr-a" label={t('chips.exprA')} value={one} onChange={setOne} result={a} />
        <Field id="expr-b" label={t('chips.exprB')} value={two} onChange={setTwo} result={b} />
      </div>
      <p className="mt-3 text-[14px] text-ink-mute">{t('chips.syntax')}</p>
      {ok && !fits && <p role="status" className="mt-6 text-[15px] text-crimson-ink">{t('chips.tooMany', { n: MAX })}</p>}
      {fits && (
        <div className="mt-8 grid gap-6 md:grid-cols-2 items-start">
          <Card className="p-5 space-y-5">
            {[['A', ya], ...(yb ? [['B', yb]] : [])].map(([name, y]) => (
              <div key={name}>
                <h2 className="text-[14px] font-medium text-ink-soft">{t('chips.shortest', { name })}</h2>
                <p className="mt-1 font-mono text-[16px] text-ink break-words">{showTerms(minimise(y), vars)}</p>
              </div>
            ))}
            {yb && (
              <p aria-live="polite" className={`text-[15px] ${differ < 0 ? 'text-emerald-ink' : 'text-crimson-ink'}`}>
                {differ < 0 ? `✓ ${t('chips.same')}` : t('chips.differ', { at: vars.map((v, k) => `${v}=${bits(differ)[k]}`).join(', ') })}
              </p>
            )}
          </Card>
          <Card className="p-2 overflow-x-auto">
            <table className="w-full font-mono text-[14px] text-ink">
              <thead><tr>{[...vars, 'A', ...(yb ? ['B'] : [])].map((v, i) => <th key={i} scope="col" className={`${cell} font-medium ${i >= vars.length ? 'text-gold-ink' : 'text-ink-mute'}`}>{v}</th>)}</tr></thead>
              <tbody>{ya.map((y, r) => (
                <tr key={r} className={yb && yb[r] !== y ? 'bg-crimson-soft' : undefined}>
                  {[...bits(r), y, ...(yb ? [yb[r]] : [])].map((x, i) => <td key={i} className={`${cell} ${i >= vars.length ? 'font-medium' : ''} ${x ? '' : 'text-ink-mute'}`}>{x}</td>)}
                </tr>
              ))}</tbody>
            </table>
          </Card>
        </div>
      )}
    </Page>
  );
}
