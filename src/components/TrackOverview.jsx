// Front page of a track: all lessons, by difficulty, with the levels in the right-hand column.
import { useT } from '../lib/i18n.jsx';
import { useDone } from '../lib/storage.js';
import { inLevel, levelsOf } from '../lib/levels.js';
import { Page, PageHeader, SectionTitle } from './ui.jsx';
import { LessonList } from './Lesson.jsx';
import { ANCHOR, TocColumn } from './Toc.jsx';

/** `track` is "/nihongo", "/circuits", "/electronics", "/chips", "/signals", "/math", "/physics" or "/quantum"; children are the tool cards. */
export default function TrackOverview({ track, lessons, children }) {
  const { t } = useT();
  const [done] = useDone();
  const name = track.slice(1);
  const texts = t(`levels.${name}`);
  const items = [...levelsOf(track).map((v) => ({ id: `level-${v}`, text: t(`levels.${v}`) })), { id: 'tools', text: t('common.tools') }];
  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_232px]">
      <Page narrow>
        <PageHeader eyebrow={t(`${name}.eyebrow`)} title={t(`${name}.title`)} lead={t(`${name}.lead`)} />
        {levelsOf(track).map((v) => {
          const list = inLevel(lessons, v);
          return (
            <section key={v} id={`level-${v}`} className={`mb-12 ${ANCHOR}`}>
              <SectionTitle aside={t('common.progress', { done: list.filter((l) => done[`${track}/${l.id}`]).length, total: list.length })}>{t(`levels.${v}`)}</SectionTitle>
              <p className="-mt-2 mb-4 text-[15px] leading-[1.6] text-ink-soft">{texts[v]}</p>
              <LessonList track={track} lessons={list} />
            </section>
          );
        })}
        <section id="tools" className={ANCHOR}>
          <SectionTitle>{t('common.tools')}</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">{children}</div>
        </section>
      </Page>
      <TocColumn items={items} track={track} />
    </div>
  );
}
