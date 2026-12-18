import { STATUS_LABEL, STATUS_ORDER, urgencyOf, type Application } from '../data';
import { useI18n } from '../i18n';
import { Card, Tile } from '../ui';

interface Props {
  apps: Application[];
  goal: number;
  setGoal: (fn: (g: number) => number) => void;
  open: (id: string) => void;
}

const BAR_COLOR: Record<string, string> = {
  todo: 'var(--c-todo)', applied: 'var(--c-applied)', interview: 'var(--c-interview)', offer: 'var(--c-offer)', rejected: 'var(--c-rejected)',
};

/** How long an application has been waiting: the longer, the more it stands out. */
const waitUrgency = (days: number) => (days >= 14 ? 'red' : days >= 10 ? 'amber' : 'blue');

export default function Dashboard({ apps, goal, setGoal, open }: Props) {
  const { t, when, date } = useI18n();
  const count = (s: Application['status']) => apps.filter((a) => a.status === s).length;
  const active = count('applied') + count('interview');
  const answered = count('interview') + count('offer') + count('rejected');
  const sent = apps.filter((a) => a.status !== 'todo').length;
  const rate = sent ? Math.round((answered / sent) * 100) : 0;

  const doNow = apps
    .filter((a) => a.status !== 'rejected' && a.next && a.next.days <= 3)
    .sort((a, b) => a.next!.days - b.next!.days);
  const nextInterview = apps
    .filter((a) => a.status === 'interview' && a.next && a.next.days >= 0)
    .sort((a, b) => a.next!.days - b.next!.days)[0];
  const waiting = apps
    .filter((a) => a.status === 'applied' && (a.sentAgo ?? 0) >= 7)
    .sort((a, b) => (b.sentAgo ?? 0) - (a.sentAgo ?? 0));
  const thisWeek = apps.filter((a) => a.status !== 'todo' && a.sentAgo !== undefined && a.sentAgo <= 6).length;
  const pct = Math.min(100, Math.round((thisWeek / Math.max(goal, 1)) * 100));

  return (
    <>
      <div className="head">
        <div>
          <h1>{t('Dashboard')}</h1>
          <p>{t('Your search at a glance')}</p>
        </div>
      </div>

      <div className="notice">
        <span className="dot" aria-hidden="true" />
        {t('Interactive mockup. Every name, number and message is invented, and nothing is saved or sent.')}
      </div>

      <div className="grid g4">
        <Card className="kpi"><small>{t('Active applications')}</small><b className="mono">{active}</b><span>{t('Applied or in interview')}</span></Card>
        <Card className="kpi"><small>{t('Interviews')}</small><b className="mono">{count('interview')}</b><span>{t('Scheduled or done')}</span></Card>
        <Card className="kpi"><small>{t('Offers')}</small><b className="mono">{count('offer')}</b><span>{t('Waiting for your answer')}</span></Card>
        <Card className="kpi"><small>{t('Response rate')}</small><b className="mono">{rate}%</b><span>{t('Replies out of sent')}</span></Card>
      </div>

      <div className="grid g2">
        <Card title={t('What to do now')}>
          {doNow.length === 0 ? <p className="empty">{t('Nothing urgent in the next days.')}</p> : (
            <div className="rows">
              {doNow.map((a) => (
                <button key={a.id} type="button" className="row" onClick={() => open(a.id)} aria-label={`${t('Open details')}: ${a.company}`}>
                  <Tile name={a.company} />
                  <span className="grow"><b>{t(a.next!.label)}, {a.company}</b><span>{t(a.role)}</span></span>
                  <span className={`u-${urgencyOf(a.next!.days)}`}>{when(a.next!.days)}</span>
                </button>
              ))}
            </div>
          )}
        </Card>

        <div className="grid" style={{ alignContent: 'start' }}>
          <Card title={t('Next interview')}>
            {nextInterview ? (
              <button type="button" className="row" style={{ padding: 0 }} onClick={() => open(nextInterview.id)}>
                <Tile name={nextInterview.company} />
                <span className="grow">
                  <b>{nextInterview.company}</b>
                  <span>{t(nextInterview.next!.label)} · {date(nextInterview.next!.days)}</span>
                </span>
                <span className={`u-${urgencyOf(nextInterview.next!.days)}`}>{when(nextInterview.next!.days)}</span>
              </button>
            ) : <p className="empty">{t('No interview scheduled.')}</p>}
          </Card>

          <Card title={t('Weekly goal')} aside={
            <span className="stepper">
              <button type="button" className="circ" aria-label={t('Decrease goal')} onClick={() => setGoal((g) => Math.max(1, g - 1))}>-</button>
              <span className="mono" aria-label={t('Goal')}>{goal}</span>
              <button type="button" className="circ" aria-label={t('Increase goal')} onClick={() => setGoal((g) => Math.min(30, g + 1))}>+</button>
            </span>
          }>
            <p className="muted" style={{ marginBottom: 10 }}><b className="mono" style={{ color: 'var(--text)', fontSize: 22 }}>{thisWeek}</b> / <span className="mono">{goal}</span> · {t('Applications sent this week')}</p>
            <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={t('Weekly goal')}><i style={{ width: `${pct}%` }} /></div>
          </Card>
        </div>
      </div>

      <div className="grid g2e">
        <Card title={t('Waiting for a reply')}>
          {waiting.length === 0 ? <p className="empty">{t('No application is waiting for more than a week.')}</p> : (
            <div className="rows">
              {waiting.map((a) => (
                <button key={a.id} type="button" className="row" onClick={() => open(a.id)} aria-label={`${t('Open details')}: ${a.company}`}>
                  <Tile name={a.company} />
                  <span className="grow"><b>{a.company}</b><span>{t(a.role)}</span></span>
                  <span className={`u-${waitUrgency(a.sentAgo ?? 0)}`}>{t('Sent {0} days ago', a.sentAgo ?? 0)}</span>
                </button>
              ))}
            </div>
          )}
        </Card>
        <Card title={t('Pipeline')}>
          <div className="bar" role="img" aria-label={STATUS_ORDER.map((s) => `${t(STATUS_LABEL[s])} ${count(s)}`).join(', ')}>
            {STATUS_ORDER.map((s) => count(s) > 0 && <i key={s} style={{ width: `${(count(s) / apps.length) * 100}%`, background: BAR_COLOR[s] }} />)}
          </div>
          <div className="legend">
            {STATUS_ORDER.map((s) => (
              <span key={s} style={{ ['--c' as string]: BAR_COLOR[s] }}>{t(STATUS_LABEL[s])} <b className="mono" style={{ color: 'var(--text)' }}>{count(s)}</b></span>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
