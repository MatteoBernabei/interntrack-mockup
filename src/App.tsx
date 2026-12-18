import { useEffect, useMemo, useState } from 'react';
import { APPLICATIONS, COURSES, MAILS, TASKS, WEEK_GOAL_DEFAULT, STATUS_ORDER, STATUS_LABEL, type Application, type Course, type Mail, type Status, type TaskItem } from './data';
import { LangCtx, makeCtx, type Lang } from './i18n';
import { Badge, Icon, Tile } from './ui';
import Dashboard from './pages/Dashboard';
import Tracker from './pages/Tracker';
import SearchPlan from './pages/SearchPlan';
import Courses from './pages/Courses';
import Inbox from './pages/Inbox';

export type Page = 'dashboard' | 'tracker' | 'plan' | 'courses' | 'inbox';
const PAGES: { id: Page; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'tracker', label: 'Tracker' },
  { id: 'plan', label: 'Search plan' },
  { id: 'courses', label: 'Courses' },
  { id: 'inbox', label: 'Inbox' },
];

type Theme = 'dark' | 'light';
const read = <T extends string>(key: string, allowed: T[], fallback: T): T => {
  try {
    const v = localStorage.getItem(key) as T | null;
    return v && allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [page, setPage] = useState<Page>('dashboard');
  const [lang, setLang] = useState<Lang>(() => {
    const saved = read<Lang>('it_mock_lang', ['en', 'it'], 'en');
    if (localStorage.getItem('it_mock_lang')) return saved;
    return navigator.language.toLowerCase().startsWith('it') ? 'it' : 'en';
  });
  const [theme, setTheme] = useState<Theme>(() => read<Theme>('it_mock_theme', ['dark', 'light'], 'dark'));
  const [apps, setApps] = useState<Application[]>(APPLICATIONS);
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [mails, setMails] = useState<Mail[]>(MAILS);
  const [tasks, setTasks] = useState<TaskItem[]>(TASKS);
  const [goal, setGoal] = useState(WEEK_GOAL_DEFAULT);
  const [selected, setSelected] = useState<string | null>(null);

  const ctx = useMemo(() => makeCtx(lang), [lang]);
  const { t } = ctx;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('it_mock_theme', theme);
      localStorage.setItem('it_mock_lang', lang);
    } catch { /* storage not available */ }
  }, [theme, lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (p: Page) => { setPage(p); setSelected(null); window.scrollTo({ top: 0 }); };

  const setStatus = (id: string, status: Status) =>
    setApps((prev) => prev.map((a) => {
      if (a.id !== id) return a;
      const next = { ...a, status };
      if (status !== 'todo' && next.sentAgo === undefined) next.sentAgo = 0;
      return next;
    }));

  const current = apps.find((a) => a.id === selected) || null;
  const unread = mails.filter((m) => m.unread).length;

  return (
    <LangCtx.Provider value={ctx}>
      <header className="top">
        <div className="brand">
          <img src={`${import.meta.env.BASE_URL}logos/${theme === 'dark' ? 'brand-white' : 'brand-black'}.png`} alt="" />
          <span>InternTrack</span>
        </div>
        <nav className="nav" aria-label="Main">
          {PAGES.map((p) => (
            <button key={p.id} type="button" className={page === p.id ? 'on' : ''} aria-current={page === p.id ? 'page' : undefined} onClick={() => go(p.id)}>
              {t(p.label)}
              {p.id === 'inbox' && unread > 0 && <b className="mono muted" style={{ marginLeft: 6 }}>{unread}</b>}
            </button>
          ))}
        </nav>
        <div className="top-end">
          <span className="pill">{t('Mockup · fictional data')}</span>
          <button type="button" className="lang mono" aria-label={`${t('Switch language')}: ${lang === 'en' ? 'Italiano' : 'English'}`} title={t('Switch language')} onClick={() => setLang(lang === 'en' ? 'it' : 'en')}>
            <span className={lang === 'it' ? 'on' : ''}>IT</span><span aria-hidden="true">/</span><span className={lang === 'en' ? 'on' : ''}>EN</span>
          </button>
          <button type="button" className="circ" aria-label={t('Switch theme')} title={t('Switch theme')} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? Icon.sun : Icon.moon}
          </button>
        </div>
      </header>

      <main className="page">
        {page === 'dashboard' && <Dashboard apps={apps} goal={goal} setGoal={setGoal} open={setSelected} />}
        {page === 'tracker' && <Tracker apps={apps} open={setSelected} />}
        {page === 'plan' && <SearchPlan />}
        {page === 'courses' && <Courses courses={courses} setCourses={setCourses} />}
        {page === 'inbox' && <Inbox mails={mails} setMails={setMails} tasks={tasks} setTasks={setTasks} />}
        <p className="faint" style={{ fontSize: 12, paddingTop: 8 }}>{t('A fictional demo of a personal job search tracker.')}</p>
      </main>

      {current && (
        <>
          <div className="scrim" onClick={() => setSelected(null)} />
          <aside className="drawer" role="dialog" aria-modal="true" aria-label={current.company}>
            <button type="button" className="circ" style={{ float: 'right' }} aria-label={t('Close')} onClick={() => setSelected(null)}>{Icon.close}</button>
            <Tile name={current.company} />
            <h2>{current.company}</h2>
            <p className="muted">{t(current.role)}</p>
            <dl>
              <dt>{t('Status')}</dt>
              <dd>
                <select value={current.status} aria-label={t('Change status')} onChange={(e) => setStatus(current.id, e.target.value as Status)}>
                  {STATUS_ORDER.map((s) => <option key={s} value={s}>{t(STATUS_LABEL[s])}</option>)}
                </select>{' '}
                <Badge status={current.status} />
              </dd>
              <dt>{t('City')}</dt><dd>{t(current.city)}</dd>
              <dt>{t('Group')}</dt><dd>{t(current.group)}</dd>
              <dt>{t('Pay')}</dt><dd className="mono">{current.pay ? t('€{0} / month', current.pay.toLocaleString(lang === 'it' ? 'it-IT' : 'en-GB')) : t('Unknown')}</dd>
              <dt>{t('Sent')}</dt>
              <dd>{current.sentAgo === undefined ? t('Not sent yet') : current.sentAgo === 0 ? t('Today') : current.sentAgo === 1 ? t('Yesterday') : t('{0} days ago', current.sentAgo)}</dd>
              <dt>{t('Next step')}</dt>
              <dd>{current.next ? `${t(current.next.label)}, ${ctx.when(current.next.days).toLowerCase()} (${ctx.date(current.next.days)})` : '-'}</dd>
            </dl>
            <h3 style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600, marginBottom: 8 }}>{t('Notes')}</h3>
            <p className="note">{current.note ? t(current.note) : t('No notes yet.')}</p>
          </aside>
        </>
      )}
    </LangCtx.Provider>
  );
}
