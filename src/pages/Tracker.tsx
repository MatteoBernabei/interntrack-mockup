import { useMemo, useState } from 'react';
import { STATUS_LABEL, STATUS_ORDER, urgencyOf, type Application, type Status } from '../data';
import { useI18n } from '../i18n';
import { Badge, Card, Tile } from '../ui';

interface Props {
  apps: Application[];
  open: (id: string) => void;
}

export default function Tracker({ apps, open }: Props) {
  const { t, lang, when } = useI18n();
  const [filter, setFilter] = useState<Status | 'all'>('all');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return apps
      .filter((a) => (filter === 'all' || a.status === filter))
      .filter((a) => !q || `${a.company} ${a.role} ${t(a.role)} ${a.city} ${t(a.city)}`.toLowerCase().includes(q))
      .sort((a, b) => {
        const da = a.status === 'rejected' || !a.next ? 999 : a.next.days;
        const db = b.status === 'rejected' || !b.next ? 999 : b.next.days;
        return da - db;
      });
  }, [apps, filter, query, t]);

  return (
    <>
      <div className="head">
        <div>
          <h1>{t('Tracker')}</h1>
          <p>{t('Applications and where they stand')}</p>
        </div>
      </div>

      <Card>
        <div className="tools" style={{ marginBottom: 14 }}>
          <input type="search" value={query} placeholder={t('Search company or role')} aria-label={t('Search applications')} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="chips" style={{ marginBottom: 12 }} role="group" aria-label={t('Status')}>
          <button type="button" className={`chip ${filter === 'all' ? 'on' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{t('All')}<b className="mono">{apps.length}</b></button>
          {STATUS_ORDER.map((s) => (
            <button key={s} type="button" className={`chip ${filter === s ? 'on' : ''}`} aria-pressed={filter === s} onClick={() => setFilter(s)}>
              {t(STATUS_LABEL[s])}<b className="mono">{apps.filter((a) => a.status === s).length}</b>
            </button>
          ))}
        </div>

        {rows.length === 0 ? <p className="empty">{t('No application matches the filters.')}</p> : (
          <table>
            <thead>
              <tr>
                <th>{t('Company')}</th>
                <th className="hide-s">{t('City')}</th>
                <th>{t('Status')}</th>
                <th>{t('Next step')}</th>
                <th className="right hide-s">{t('Pay')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => {
                const showNext = a.next && a.status !== 'rejected';
                const u = showNext ? urgencyOf(a.next!.days) : 'grey';
                return (
                  <tr key={a.id} className={u === 'red' || u === 'amber' || u === 'blue' ? `t-${u}` : ''} tabIndex={0} onClick={() => open(a.id)} onKeyDown={(e) => { if (e.key === 'Enter') open(a.id); }}>
                    <td>
                      <div className="cell">
                        <Tile name={a.company} />
                        <div><b>{a.company}</b><span>{t(a.role)}</span></div>
                      </div>
                    </td>
                    <td className="hide-s muted">{t(a.city)}</td>
                    <td><Badge status={a.status} /></td>
                    <td>{showNext ? <span className={`u-${u}`}>{t(a.next!.label)} · {when(a.next!.days)}</span> : <span className="faint">-</span>}</td>
                    <td className="right hide-s mono muted">{a.pay ? t('€{0} / month', a.pay.toLocaleString(lang === 'it' ? 'it-IT' : 'en-GB')) : '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </>
  );
}
