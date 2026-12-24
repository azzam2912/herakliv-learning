import { useT } from '../lib/i18n.jsx';
import { useDone } from '../lib/storage.js';
import { inLevel, LEVELS, useLevel } from '../lib/levels.js';
import { SectionTitle } from './ui.jsx';
import { LessonList } from './Lesson.jsx';

/** Level choice, then the lessons of that level. `track` is "/nihongo" or "/circuits". */
export default function LevelPicker({ track, lessons }) {
  const { t } = useT();
  const [done] = useDone();
  const [level, setLevel] = useLevel(track);
  const count = (list) => list.filter((l) => done[`${track}/${l.id}`]).length;
  const shown = level ? inLevel(lessons, level) : [];
  const on = track === '/circuits' ? 'border-navy bg-navy-soft' : 'border-crimson bg-crimson-soft';
  const texts = t(`levels.${track.slice(1)}`);
  return (
    <>
      <SectionTitle>{t(level ? 'levels.yours' : 'levels.pick')}</SectionTitle>
      <div role="group" aria-label={t('levels.pick')} className="grid gap-3 md:grid-cols-3 mb-12">
        {LEVELS.map((v) => {
          const list = inLevel(lessons, v);
          return (
            <button key={v} type="button" aria-pressed={level === v} onClick={() => setLevel(v)}
              className={`flex flex-col text-left p-5 rounded-lg border transition-colors ${level === v ? on : 'bg-surface border-hairline hover:bg-surface-alt'}`}>
              <span className="flex w-full items-baseline justify-between gap-3">
                <span className="font-serif text-[21px] font-medium tracking-tightish text-ink">{t(`levels.${v}`)}</span>
                <span className="font-mono text-[12px] text-ink-soft">{count(list)}/{list.length}</span>
              </span>
              <span className="block mt-1.5 text-[14.5px] leading-[1.55] text-ink-soft">{texts[v]}</span>
            </button>
          );
        })}
      </div>
      {level && (
        <>
          <SectionTitle aside={t('common.progress', { done: count(shown), total: shown.length })}>{t(`${track.slice(1)}.lessons`)}</SectionTitle>
          <LessonList track={track} lessons={shown} />
        </>
      )}
    </>
  );
}
