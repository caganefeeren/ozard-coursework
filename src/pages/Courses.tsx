import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cover, SitePage } from '../components/Site';
import { courses, statusLabel, universities, type UniId } from '../data/courses';

export default function Courses() {
  const [uni, setUni] = useState<UniId>('koc');
  const [q, setQ] = useState('');
  const all = courses.filter((c) => c.uni === uni);
  const query = q.toLocaleLowerCase('tr').trim();
  const list = all.filter((c) => !query || `${c.code} ${c.name}`.toLocaleLowerCase('tr').includes(query));
  const open = all.filter((c) => c.status !== 'soon').length;

  return (
    <SitePage>
      <section className="center" style={{ padding: '72px 24px 0' }}>
        <h1 className="h-1">Hangi dersin var?</h1>
        <div className="seg" role="group" aria-label="Üniversite" style={{ marginTop: 28 }}>
          {universities.map((u) => (
            <button key={u.id} aria-pressed={u.id === uni} onClick={() => { setUni(u.id); setQ(''); }}>{u.short}</button>
          ))}
        </div>
        <label style={{ margin: '20px auto 0', maxWidth: 560, display: 'flex', alignItems: 'center', gap: 10, borderRadius: 20, padding: '0 18px', boxShadow: 'inset 0 0 0 1px var(--line), 0 8px 24px rgba(8,47,98,0.06)' }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A3A3A3" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <span className="sr-only">Ders ara</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ders kodu ya da adı" style={{ flex: 1, minWidth: 0, border: 0, outline: 'none', font: 'inherit', fontSize: 15, padding: '16px 0', background: 'transparent' }} />
        </label>
        <p style={{ margin: '14px 0 0', fontSize: 13, color: 'var(--faint)' }}>{all.length} ders · {open} tanesi bu finallere hazır</p>
      </section>

      <section style={{ padding: '48px 24px 112px' }}>
        {list.length > 0 ? (
          <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '40px 24px', justifyItems: 'center' }}>
            {list.map((c, i) => (
              <Cover key={c.id} code={c.code} name={c.name} status={statusLabel[c.status]} color={c.color} soon={c.status === 'soon'}
                to={c.status === 'ready' ? `/ders/${c.id}` : '/katki'} rotate={[-2, 1, -1, 2, 0][i % 5]} />
            ))}
          </div>
        ) : (
          <div className="center" style={{ maxWidth: 480, margin: '0 auto' }}>
            <p className="serif" style={{ margin: 0, fontSize: 26 }}>Bu dersi henüz açmadık.</p>
            <p className="muted">Söyle, yeterli istek gelince açalım.</p>
            <Link to="/katki" className="btn btn-oz" style={{ marginTop: 12 }}>Ders öner</Link>
          </div>
        )}
        <p className="center muted" style={{ maxWidth: 1100, margin: '64px auto 0', fontSize: 14 }}>
          Soluk kapaklılar yakında. <Link to="/katki" style={{ color: 'var(--blue)', textDecoration: 'none' }}>Çıkmış sınavlarını yükle</Link>, kredi kazan, kredilerinle istediğin dersi aç.
        </p>
      </section>
    </SitePage>
  );
}
