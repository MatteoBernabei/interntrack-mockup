import { useState } from 'react';
import { EVENTS, MAIL_TAG_LABEL, urgencyOf, type Mail, type TaskItem } from '../data';
import { useI18n } from '../i18n';
import { Card, Icon } from '../ui';

interface Props {
  mails: Mail[];
  setMails: (fn: (prev: Mail[]) => Mail[]) => void;
  tasks: TaskItem[];
  setTasks: (fn: (prev: TaskItem[]) => TaskItem[]) => void;
}

type Tab = 'mail' | 'calendar' | 'tasks';
const TAG_CLASS: Record<Mail['tag'], string> = { interview: 's-interview', reply: 's-applied', offer: 's-offer', rejection: 's-rejected', info: 's-todo' };

export default function Inbox({ mails, setMails, tasks, setTasks }: Props) {
  const { t, when, date } = useI18n();
  const [tab, setTab] = useState<Tab>('mail');
  const [sel, setSel] = useState<string | null>(null);
  const unread = mails.filter((m) => m.unread).length;
  const current = mails.find((m) => m.id === sel) || null;

  const openMail = (id: string) => {
    setSel(id);
    setMails((prev) => prev.map((m) => (m.id === id ? { ...m, unread: false } : m)));
  };

  return (
    <>
      <div className="head">
        <div>
          <h1>{t('Inbox')}</h1>
          <p>{t('Mail, calendar and tasks')}</p>
        </div>
        <div className="chips" role="tablist" aria-label={t('Inbox')}>
          {(['mail', 'calendar', 'tasks'] as Tab[]).map((x) => (
            <button key={x} type="button" role="tab" aria-selected={tab === x} className={`chip ${tab === x ? 'on' : ''}`} onClick={() => setTab(x)}>
              {t(x === 'mail' ? 'Mail' : x === 'calendar' ? 'Calendar' : 'Tasks')}
              {x === 'mail' && unread > 0 && <b className="mono">{unread}</b>}
            </button>
          ))}
        </div>
      </div>

      {tab === 'mail' && (
        <div className="split">
          <Card>
            <div className="rows">
              {mails.map((m) => (
                <button key={m.id} type="button" className={`row mail-item ${m.unread ? 'unread' : ''} ${sel === m.id ? 'sel' : ''}`} onClick={() => openMail(m.id)} aria-current={sel === m.id}>
                  <span className="grow">
                    <b style={{ whiteSpace: 'normal' }}>{t(m.from)}</b>
                    <span style={{ display: 'block' }}>{t(m.subject)}</span>
                    <span className="faint" style={{ display: 'block', fontSize: 12 }}>{t(m.ago)}</span>
                  </span>
                  <span className={`badge ${TAG_CLASS[m.tag]}`}>{t(MAIL_TAG_LABEL[m.tag])}</span>
                </button>
              ))}
            </div>
          </Card>
          <Card className="reader">
            {current ? (
              <>
                <span className={`badge ${TAG_CLASS[current.tag]}`}>{t(MAIL_TAG_LABEL[current.tag])}</span>
                <h3>{t(current.subject)}</h3>
                <p className="muted">{t(current.from)} · {t(current.ago)}</p>
                <pre>{t(current.body)}</pre>
              </>
            ) : <p className="empty">{t('Select a message to read it.')}</p>}
          </Card>
        </div>
      )}

      {tab === 'calendar' && (
        <Card>
          <div className="rows">
            {EVENTS.slice().sort((a, b) => a.days - b.days).map((e) => (
              <div key={e.id} className="row">
                <span className="mono muted" style={{ width: 56 }}>{date(e.days)}</span>
                <span className="grow">
                  <b style={{ whiteSpace: 'normal' }}>{t(e.title)}</b>
                  <span>{e.time}{e.place ? ` · ${t(e.place)}` : ''}</span>
                </span>
                <span className={`u-${urgencyOf(e.days)}`}>{when(e.days)}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'tasks' && (
        <Card>
          <div className="rows">
            {tasks.map((k) => (
              <div key={k.id} className={`row ${k.done ? 'task-done' : ''}`}>
                <button type="button" className={`check ${k.done ? 'on' : ''}`} role="checkbox" aria-checked={k.done} aria-label={`${t('Mark as done')}: ${t(k.title)}`} onClick={() => setTasks((prev) => prev.map((x) => (x.id === k.id ? { ...x, done: !x.done } : x)))}>{k.done && Icon.check}</button>
                <span className="grow"><b style={{ whiteSpace: 'normal' }}>{t(k.title)}</b></span>
                {!k.done && <span className={`u-${k.due < 0 ? 'red' : urgencyOf(k.due)}`}>{k.due < 0 ? t('Overdue') : when(k.due)}</span>}
              </div>
            ))}
          </div>
        </Card>
      )}
    </>
  );
}
