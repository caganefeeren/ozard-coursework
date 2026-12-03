import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell, CoinIcon } from '../components/AppShell';
import { courses } from '../data/courses';
import { credits as rules } from '../data/pricing';
import { useProgress } from '../state/progress';

const earnIcon: Record<string, { bg: string; path: string; color: string }> = {
  exam: { bg: '#FDECEC', color: '#E5484D', path: 'M6 3h9l4 4v14H6zM12 17v-6M9 14l3-3 3 3' },
  syllabus: { bg: '#EEF5FE', color: '#2F86E8', path: 'M5 4h14v16H5zM8 8h8M8 12h8M8 16h5' },
  invite: { bg: '#EFECFE', color: '#7C6CF0', path: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M18 8v6M15 11h6' },
  streak: { bg: '#FFF6EA', color: '#F5A524', path: 'M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z' },
};

export default function Credits() {
  const { progress, streak, unlockCourse } = useProgress();
  const [copied, setCopied] = useState(false);
  const price = rules.coursePrice;
  const pct = Math.min(100, Math.round((progress.credits / price) * 100));
  const unlockable = courses.filter((c) => c.status !== 'soon');

  const copyInvite = async () => {
    try { await navigator.clipboard.writeText(`${location.origin}${location.pathname}#/kayit?davet=${encodeURIComponent('ozard')}`); } catch { /* clipboard can be blocked; still show feedback */ }
    setCopied(true);
  };

  return (
    <AppShell back={{ to: '/yol/koc-math106', label: 'Yola dön' }} title={<span style={{ fontSize: 15, fontWeight: 600 }}>Kredilerin</span>}>
      <main className="narrow" style={{ padding: '24px 20px 80px', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <section className="grain-blue" style={{ borderRadius: 24, padding: 26, color: '#fff', boxShadow: '0 6px 0 #3C86D6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <CoinIcon size={48} ring="#FFFFFF" mark="#2F86E8" />
            <div>
              <p className="serif" style={{ margin: 0, fontSize: 48, lineHeight: 1 }}>{progress.credits}</p>
              <p style={{ margin: '4px 0 0', fontSize: 14, opacity: 0.85 }}>kredi</p>
            </div>
          </div>
          <p style={{ margin: '18px 0 8px', fontSize: 14 }}>{progress.credits >= price ? 'Bir ders açmaya yetecek kredin var.' : `Sıradaki ders için ${price - progress.credits} kredi daha.`}</p>
          <div style={{ height: 12, borderRadius: 99, background: 'rgba(255,255,255,0.3)', overflow: 'hidden' }}><div style={{ height: '100%', width: `${pct}%`, background: '#fff', borderRadius: 99 }} /></div>
        </section>

        <section>
          <h2 className="serif" style={{ margin: 0, fontSize: 28 }}>Kredi kazan</h2>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {rules.earn.map((e) => {
              const ic = earnIcon[e.id];
              const body = (
                <>
                  <span style={{ flex: 'none', width: 44, height: 44, borderRadius: 14, background: ic.bg, display: 'grid', placeItems: 'center' }}>
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill={e.id === 'streak' ? ic.color : 'none'} stroke={e.id === 'streak' ? 'none' : ic.color} strokeWidth="2"><path d={ic.path} /></svg>
                  </span>
                  <span style={{ flex: '1 1 180px' }}>
                    <span style={{ display: 'block', fontSize: 16, fontWeight: 600 }}>{e.title}</span>
                    <span className="muted" style={{ fontSize: 13 }}>{e.id === 'streak' ? `${e.detail} Şu an ${streak % 7} / 7.` : e.detail}</span>
                  </span>
                  {e.id === 'invite' && (
                    <button className={`btn chunk ${copied ? '' : 'btn-chunk-light'}`} style={{ height: 38, fontSize: 13, ...(copied ? { background: '#EAF7EF', color: 'var(--green-dark)' } : {}) }} onClick={(ev) => { ev.preventDefault(); copyInvite(); }}>
                      {copied ? 'Kopyalandı' : 'Bağlantıyı kopyala'}
                    </button>
                  )}
                  <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--blue)' }}>+{e.amount}</span>
                </>
              );
              const style: React.CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, textDecoration: 'none', border: '2px solid #E5E5E5', boxShadow: '0 4px 0 #E5E5E5', borderRadius: 18, padding: '14px 16px' };
              return e.id === 'exam' || e.id === 'syllabus'
                ? <Link key={e.id} to="/katki" className="chunk" style={style}>{body}</Link>
                : <div key={e.id} style={style}>{body}</div>;
            })}
          </div>
        </section>

        <section>
          <h2 className="serif" style={{ margin: 0, fontSize: 28 }}>Kredini harca</h2>
          <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>Bir dersin bu dönemki bütün sınavları: {price} kredi.</p>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {unlockable.map((c) => {
              const owned = progress.ownedCourses.includes(c.id);
              const can = !owned && progress.credits >= price;
              return (
                <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 14, border: '2px solid #E5E5E5', borderRadius: 18, padding: '12px 14px' }}>
                  <span style={{ flex: 'none', width: 34, height: 44, borderRadius: '4px 9px 9px 4px', background: c.color, boxShadow: 'inset 3px 0 0 rgba(0,0,0,0.15)' }} />
                  <span style={{ flex: 1, minWidth: 0 }}><span style={{ display: 'block', fontSize: 16, fontWeight: 600 }}>{c.code}</span><span className="muted" style={{ fontSize: 13 }}>{c.name}{c.status === 'january' ? ' · Ocak’ta açılır' : ''}</span></span>
                  {owned
                    ? <span className="btn" style={{ height: 42, background: '#EAF7EF', color: 'var(--green-dark)', fontWeight: 600 }}>Açık</span>
                    : <button className={`btn chunk ${can ? 'btn-chunk-dark' : ''}`} style={{ height: 42 }} disabled={!can} onClick={() => unlockCourse(c.id)}>
                        {can ? `${price} kredi ile aç` : `${price - progress.credits} kredi eksik`}
                      </button>}
                </div>
              );
            })}
          </div>
        </section>

        <section style={{ borderTop: '1px dashed var(--dash)', paddingTop: 20 }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Kurallar</p>
          <ul className="muted" style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13, lineHeight: 1.8 }}>
            {rules.rules.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
      </main>
    </AppShell>
  );
}
