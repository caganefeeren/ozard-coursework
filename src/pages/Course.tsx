import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SitePage } from '../components/Site';
import { findCourse, math106Packs, uniName } from '../data/courses';

export default function Course() {
  const { courseId } = useParams();
  const course = findCourse(courseId);
  const [examId, setExamId] = useState<'mt1' | 'mt2' | 'final'>('final');

  if (!course) {
    return <SitePage><div className="narrow section center"><h1 className="h-2">Ders bulunamadı</h1><Link to="/dersler" className="btn btn-oz" style={{ marginTop: 20 }}>Derslere dön</Link></div></SitePage>;
  }

  // Only MATH 106 has written content in the prototype; other ready courses reuse its structure.
  const packs = math106Packs;
  const pack = packs.find((p) => p.id === examId)!;

  return (
    <SitePage>
      <section className="lined" style={{ padding: '56px 24px 64px', borderBottom: '1px solid rgba(30,60,110,0.08)' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
          <div className="cover" style={{ width: 190, height: 248, background: course.color, transform: 'rotate(-3deg)' }}>
            <b style={{ fontSize: 18 }}>{course.code}</b>
            <small>{course.name}</small>
            <span className="status">{uniName(course.uni).split(' ')[0]} · Güz 2026</span>
          </div>
          <div style={{ flex: '1 1 420px', minWidth: 0 }}>
            <p className="muted" style={{ margin: 0, fontSize: 13 }}><Link to="/dersler" style={{ textDecoration: 'none' }}>{uniName(course.uni)}</Link></p>
            <h1 className="h-1" style={{ marginTop: 10, lineHeight: 0.95 }}>{course.name} finaline<br />hazırlan.</h1>
            <p className="lead" style={{ maxWidth: 500 }}>Koç sınavlarından, ders müfredatıyla. Anlatım Türkçe, terimler İngilizce. {course.pastExamNote}.</p>
            <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/kayit" className="btn btn-dark" style={{ height: 52 }}>Finali al · ₺799</Link>
              <Link to="/pratik/kismi-integrasyon" className="btn btn-oz" style={{ height: 52 }}>İlk konuyu ücretsiz dene</Link>
            </div>
            <p className="muted" style={{ margin: '14px 0 0', fontSize: 13 }}>Final: [SINAV TARİHİ] · Premium 2 ve üstüne dahil · 20 krediyle de açılır</p>
          </div>
        </div>
      </section>

      <div className="container" role="tablist" aria-label="Sınav" style={{ maxWidth: 1040, display: 'flex', gap: 28, borderBottom: '1px solid rgba(23,23,23,0.08)' }}>
        {packs.map((p) => (
          <button key={p.id} role="tab" aria-selected={p.id === examId} onClick={() => setExamId(p.id)}
            style={{ padding: '18px 0', marginBottom: -1, border: 0, background: 'transparent', cursor: 'pointer', fontSize: 15, borderBottom: `2px solid ${p.id === examId ? 'var(--ink)' : 'transparent'}`, color: p.id === examId ? 'var(--ink)' : 'var(--subtle)', fontWeight: p.id === examId ? 600 : 400 }}>
            {p.label}{p.past ? ' · geçti' : ''}
          </button>
        ))}
      </div>

      <section style={{ padding: '48px 24px 112px' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 64 }}>
          <div style={{ flex: '999 1 520px', minWidth: 0 }}>
            <h2 className="serif" style={{ fontSize: 30, margin: 0 }}>Konular</h2>
            <p className="muted" style={{ fontSize: 14 }}>{pack.note}</p>
            <div className="dash-list">
              {pack.topics.map((t) => (
                <details key={t.title}>
                  <summary style={{ alignItems: 'baseline' }}>
                    <span style={{ fontSize: 16, fontWeight: 500 }}>{t.title}</span>
                    <span style={{ fontSize: 13, color: 'var(--faint)', whiteSpace: 'nowrap' }}>
                      {t.free && <span style={{ color: '#166534', background: '#E8F7EE', padding: '3px 8px', borderRadius: 999, marginRight: 10, fontSize: 12 }}>Ücretsiz</span>}
                      {t.meta}
                    </span>
                  </summary>
                  <div style={{ marginTop: 12 }}>
                    {t.items.map((i) => (
                      <div key={i.title} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14, padding: '6px 0', color: 'var(--text)' }}>
                        <span>{i.title}</span>
                        {i.kind === 'Pratik' ? <Link to="/pratik/kismi-integrasyon" style={{ color: 'var(--blue)', textDecoration: 'none' }}>Pratik →</Link> : <span style={{ color: 'var(--faint)' }}>{i.kind}</span>}
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>

            <h2 className="serif" style={{ fontSize: 30, margin: '56px 0 0' }}>Çıkmış sınavlar</h2>
            <p className="muted" style={{ fontSize: 14 }}>Hepsi süreli prova olarak çözülebilir. Çözümü olmayanları Ozard çözdü, öğrenci kontrolünden geçti.</p>
            <div className="dash-list">
              {pack.pastExams.map((e) => (
                <div key={e.term} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                  <span style={{ fontSize: 15 }}>{e.term}</span>
                  <span style={{ display: 'flex', gap: 18, fontSize: 13, color: 'var(--faint)' }}>{e.source}<Link to="/yol/koc-math106" style={{ color: 'var(--blue)', textDecoration: 'none', fontSize: 14 }}>Prova →</Link></span>
                </div>
              ))}
            </div>
          </div>

          <aside style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <p className="muted" style={{ margin: 0, fontSize: 13 }}>Bu pakette</p>
              <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: '16px 12px' }}>
                {[[String(pack.topics.length), 'konu'], [String(pack.pastExams.length), 'çıkmış sınav'], ['[N]', 'çözümlü soru'], ['[N]', 'dakika anlatım']].map(([v, k]) => (
                  <div key={k}><p className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1 }}>{v}</p><p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>{k}</p></div>
                ))}
              </div>
            </div>
            <div className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <span aria-hidden="true" style={{ flex: 'none', width: 44, height: 44, borderRadius: '50%', background: '#F5F5F5' }} />
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--muted)' }}><b style={{ color: 'var(--ink)' }}>[ÖĞRENCİ ADI]</b> kontrol etti. {course.code}’yı [NOT] ile geçti.</p>
            </div>
            <Link to="/yol/koc-math106" className="btn btn-oz btn-block">Final yoluna git</Link>
          </aside>
        </div>
      </section>
    </SitePage>
  );
}
