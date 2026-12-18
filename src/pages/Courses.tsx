import { useState } from 'react';
import { COURSE_STATUS_LABEL, duration, type Course, type CourseStatus } from '../data';
import { useI18n } from '../i18n';
import { Card, Tile } from '../ui';

interface Props {
  courses: Course[];
  setCourses: (fn: (prev: Course[]) => Course[]) => void;
}

const NEXT: Record<CourseStatus, CourseStatus> = { todo: 'doing', doing: 'done', done: 'todo' };
const ORDER: CourseStatus[] = ['todo', 'doing', 'done'];

export default function Courses({ courses, setCourses }: Props) {
  const { t } = useI18n();
  const [filter, setFilter] = useState<CourseStatus | 'all'>('all');
  const [text, setText] = useState('');

  const done = courses.filter((c) => c.status === 'done').length;
  const pct = courses.length ? Math.round((done / courses.length) * 100) : 0;
  const shown = courses.filter((c) => filter === 'all' || c.status === filter);

  const add = () => {
    const title = text.trim().slice(0, 70);
    if (!title) return;
    setCourses((prev) => [{ id: `n${Date.now()}`, title, platform: 'Other', status: 'todo' }, ...prev]);
    setText('');
  };

  return (
    <>
      <div className="head">
        <div>
          <h1>{t('Courses and certificates')}</h1>
          <p>{t('Save courses you want to take and follow your progress.')}</p>
        </div>
      </div>

      <Card>
        <div className="add">
          <input type="text" value={text} placeholder={t('Paste a course link or write its name')} aria-label={t('Add a course')} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') add(); }} />
          <button type="button" className="btn primary" onClick={add}>{t('Add')}</button>
        </div>
        <p className="faint" style={{ fontSize: 12, marginTop: 8 }}>{t('Mockup: nothing is read from the link, the course is added with the text you typed.')}</p>

        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '18px 0 6px' }} className="muted">
          <span><b className="mono" style={{ color: 'var(--text)' }}>{done}</b> {t('of')} <span className="mono">{courses.length}</span> {t('completed')}</span>
          <span className="mono">{pct}%</span>
        </div>
        <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={t('Courses')}><i style={{ width: `${pct}%` }} /></div>

        <div className="chips" style={{ margin: '16px 0 8px' }} role="group" aria-label={t('Status')}>
          <button type="button" className={`chip ${filter === 'all' ? 'on' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{t('All')}<b className="mono">{courses.length}</b></button>
          {ORDER.map((s) => (
            <button key={s} type="button" className={`chip ${filter === s ? 'on' : ''}`} aria-pressed={filter === s} onClick={() => setFilter(s)}>
              {t(COURSE_STATUS_LABEL[s])}<b className="mono">{courses.filter((c) => c.status === s).length}</b>
            </button>
          ))}
        </div>

        <div className="rows">
          {shown.map((c) => (
            <div key={c.id} className={`row course-${c.status}`}>
              <Tile name={c.platform} logo={c.logo} />
              <span className="grow">
                <b style={{ whiteSpace: 'normal' }}>{t(c.title)}</b>
                <span>{t(c.platform)}{c.minutes ? ` · ${duration(c.minutes)}` : ''}</span>
              </span>
              <button type="button" className="btn sm" title={t('Click the status to change it')} aria-label={`${t(c.title)}: ${t(COURSE_STATUS_LABEL[c.status])}. ${t('Click the status to change it')}`}
                onClick={() => setCourses((prev) => prev.map((x) => (x.id === c.id ? { ...x, status: NEXT[x.status] } : x)))}>
                <span className={`c-${c.status}`}>{t(COURSE_STATUS_LABEL[c.status])}</span>
              </button>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
