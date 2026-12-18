import { useState } from 'react';
import { CITIES, PLATFORMS, ROLE_GROUPS, WEEKLY_TASKS } from '../data';
import { useI18n } from '../i18n';
import { Card, Icon } from '../ui';

const toggle = (set: Set<string>, v: string) => {
  const n = new Set(set);
  if (n.has(v)) n.delete(v); else n.add(v);
  return n;
};

export default function SearchPlan() {
  const { t } = useI18n();
  const [roles, setRoles] = useState<Set<string>>(new Set(['Strategy Analyst', 'Data Analyst', 'Business Operations']));
  const [cities, setCities] = useState<Set<string>>(new Set(['Milan', 'Berlin', 'Amsterdam']));
  const [checked, setChecked] = useState<Set<string>>(new Set(['Job boards']));
  const [done, setDone] = useState<Set<string>>(new Set([WEEKLY_TASKS[0]]));

  return (
    <>
      <div className="head">
        <div>
          <h1>{t('Search plan')}</h1>
          <p>{t('Where and what to look for')}</p>
        </div>
      </div>

      <div className="grid g2e">
        <Card title={t('Roles to look for')}>
          {ROLE_GROUPS.map((g) => (
            <div key={g.group} style={{ marginBottom: 14 }}>
              <p className="faint" style={{ fontSize: 12, marginBottom: 6 }}>{t(g.group)}</p>
              <div className="chips">
                {g.roles.map((r) => (
                  <button key={r} type="button" className={`chip ${roles.has(r) ? 'on' : ''}`} aria-pressed={roles.has(r)} onClick={() => setRoles(toggle(roles, r))}>{t(r)}</button>
                ))}
              </div>
            </div>
          ))}
        </Card>

        <div className="grid" style={{ alignContent: 'start' }}>
          <Card title={t('Cities and remote')}>
            <div className="chips">
              {CITIES.map((c) => (
                <button key={c} type="button" className={`chip ${cities.has(c) ? 'on' : ''}`} aria-pressed={cities.has(c)} onClick={() => setCities(toggle(cities, c))}>{t(c)}</button>
              ))}
            </div>
          </Card>

          <Card title={t('This week')} aside={<span className="mono muted">{done.size} / {WEEKLY_TASKS.length} · {t('tasks done')}</span>}>
            <div className="rows">
              {WEEKLY_TASKS.map((w) => (
                <div key={w} className={`row ${done.has(w) ? 'task-done' : ''}`}>
                  <button type="button" className={`check ${done.has(w) ? 'on' : ''}`} role="checkbox" aria-checked={done.has(w)} aria-label={t(w)} onClick={() => setDone(toggle(done, w))}>{done.has(w) && Icon.check}</button>
                  <span className="grow"><b style={{ whiteSpace: 'normal' }}>{t(w)}</b></span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card title={t('Where to look')}>
        <div className="rows">
          {PLATFORMS.map((p) => (
            <div key={p.name} className="row">
              <span className="grow">
                <b style={{ whiteSpace: 'normal' }}>{t(p.name)} <span className="pill" style={{ marginLeft: 6 }}>{t(p.kind)}</span></b>
                <span>{t(p.hint)}</span>
              </span>
              <button type="button" className={`btn sm ${checked.has(p.name) ? '' : 'primary'}`} aria-pressed={checked.has(p.name)} onClick={() => setChecked(toggle(checked, p.name))}>
                {checked.has(p.name) ? t('Checked today') : t('Mark as checked')}
              </button>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
