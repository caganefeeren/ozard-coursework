import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Mascot, SitePage } from '../components/Site';
import { findCourse, math106Packs, uniName, type Course as CourseT } from '../data/courses';
import { lessons } from '../data/lessons';
import { credits as creditRules } from '../data/pricing';
import { daysUntil, formatDate, useProgress } from '../state/progress';

function Hero({ course, children }: { course: CourseT; children: React.ReactNode }) {
  return (
    <section className="lined" style={{ padding: '56px 24px 64px', borderBottom: '1px solid rgba(30,60,110,0.08)' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 48, alignItems: 'center' }}>
        <div className={`cover${course.status === 'soon' ? ' soon' : ''}`} style={{ width: 190, height: 248, background: course.color, transform: 'rotate(-3deg)' }}>
          <b style={{ fontSize: 18 }}>{course.code}</b>
          <small>{course.name}</small>
          <span className="status">{uniName(course.uni).split(' ')[0]} · Güz 2026</span>
        </div>
        <div style={{ flex: '1 1 420px', minWidth: 0 }}>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}><Link to="/dersler" style={{ textDecoration: 'none' }}>{uniName(course.uni)}</Link></p>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Courses whose pack is not written yet: say so plainly and offer the useful next steps. */
function Preparing({ course }: { course: CourseT }) {
  return (
    <SitePage>
      <Hero course={course}>
        <h1 className="h-1" style={{ marginTop: 10, lineHeight: 0.95 }}>{course.code} paketi<br />hazırlanıyor.</h1>
        <p className="lead" style={{ maxWidth: 520 }}>
          {course.status === 'january' ? 'Final paketi Ocak finallerinden önce açılacak.' : 'Bu ders sıradaki dönem için listede.'}
          {course.pastExamNote ? ` Arşivimizde ${course.pastExamNote} var; çözümleri ve konu özetleri yazılıyor.` : ' Çıkmış sınav topluyoruz.'}
        </p>
        <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <Link to="/katki" className="btn btn-dark" style={{ height: 52 }}>Açılınca haber ver</Link>
          <Link to="/pratik/kismi-integrasyon" className="btn btn-oz" style={{ height: 52 }}>Örnek bir dersi dene</Link>
        </div>
      </Hero>
      <section style={{ padding: '64px 24px 112px' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {[
            ['Pakette neler olacak', 'Konu özetleri, adım adım çözülmüş çıkmış sorular, pratik dersleri ve süreli prova. Hepsi bu dersin kendi sınavlarından.'],
            ['Daha hızlı açılsın', `Çıkmış sınavın ya da syllabus’un varsa yükle. Onaylanınca kredi kazanırsın; ${creditRules.coursePrice} krediyle bir dersi açarsın.`],
            ['Bu arada', 'Koç MATH 106 finalinin ilk dersleri açık. Nasıl çalıştığını orada görebilirsin.'],
          ].map(([t, d]) => (
            <div key={t} className="card"><p style={{ margin: 0, fontWeight: 600 }}>{t}</p><p className="muted" style={{ margin: '8px 0 0', fontSize: 14, lineHeight: 1.6 }}>{d}</p></div>
          ))}
        </div>
      </section>
    </SitePage>
  );
}

export default function Course() {
  const { courseId } = useParams();
  const course = findCourse(courseId);
  const { progress } = useProgress();
  const [examId, setExamId] = useState<'mt1' | 'mt2' | 'final'>('final');

  if (!course) {
    return (
      <SitePage>
        <div className="narrow section center"><Mascot size={90} /><h1 className="h-2" style={{ marginTop: 16 }}>Ders bulunamadı</h1><Link to="/dersler" className="btn btn-oz" style={{ marginTop: 20 }}>Derslere dön</Link></div>
      </SitePage>
    );
  }
  if (course.id !== 'koc-math106') return <Preparing course={course} />;

  const pack = math106Packs.find((p) => p.id === examId)!;
  const courseLessons = lessons.filter((l) => l.courseId === course.id);
  const days = daysUntil(progress.examDate);

  return (
    <SitePage>
      <Hero course={course}>
        <h1 className="h-1" style={{ marginTop: 10, lineHeight: 0.95 }}>Calculus finaline<br />hazırlan.</h1>
        <p className="lead" style={{ maxWidth: 520 }}>Koç sınavlarından, ders müfredatıyla. Anlatım Türkçe, terimler İngilizce. Arşivde 2011’den bu yana {course.pastExamNote}.</p>
        <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <Link to="/yol/koc-math106" className="btn btn-dark" style={{ height: 52 }}>Final yoluna başla</Link>
          <Link to="/fiyatlar" className="btn btn-oz" style={{ height: 52 }}>Fiyatlar</Link>
        </div>
        <p className="muted" style={{ margin: '14px 0 0', fontSize: 13 }}>
          {days != null && days >= 0 ? `Finalin ${formatDate(progress.examDate!)}, ${days} gün kaldı.` : <>Sınav tarihini eklersen sana göre plan kurarız. <Link to="/kayit" style={{ color: 'var(--blue)', textDecoration: 'none' }}>Tarih ekle</Link></>}
        </p>
      </Hero>

      <div className="container" role="tablist" aria-label="Sınav" style={{ maxWidth: 1040, display: 'flex', gap: 28, borderBottom: '1px solid rgba(23,23,23,0.08)', overflowX: 'auto' }}>
        {math106Packs.map((p) => (
          <button key={p.id} role="tab" aria-selected={p.id === examId} onClick={() => setExamId(p.id)}
            style={{ flex: 'none', padding: '18px 0', marginBottom: -1, border: 0, background: 'transparent', cursor: 'pointer', fontSize: 15, borderBottom: `2px solid ${p.id === examId ? 'var(--ink)' : 'transparent'}`, color: p.id === examId ? 'var(--ink)' : 'var(--subtle)', fontWeight: p.id === examId ? 600 : 400 }}>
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
              {pack.topics.map((t) => {
                const open = !!t.lessonId;
                return (
                  <div key={t.title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16 }}>
                    <span>
                      <span style={{ display: 'block', fontSize: 16, fontWeight: 500 }}>{t.title}</span>
                      <span style={{ fontSize: 13, color: 'var(--faint)' }}>{t.items.map((i) => i.title).join(' · ')}</span>
                    </span>
                    {open
                      ? <Link to={`/pratik/${t.lessonId}`} className="btn btn-chunk-dark chunk" style={{ height: 40, fontSize: 14, flex: 'none' }}>Pratik yap</Link>
                      : <span style={{ fontSize: 13, color: 'var(--faint)', whiteSpace: 'nowrap' }}>Hazırlanıyor</span>}
                  </div>
                );
              })}
            </div>

            <h2 className="serif" style={{ fontSize: 30, margin: '56px 0 0' }}>Arşivdeki sınavlar</h2>
            <p className="muted" style={{ fontSize: 14 }}>Paket bu sınavlardan hazırlanıyor. Süreli prova modu açılınca her biri tek tıkla çözülebilecek.</p>
            <div className="dash-list">
              {pack.pastExams.map((e) => (
                <div key={e.term} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                  <span style={{ fontSize: 15 }}>{e.term}</span>
                  <span style={{ fontSize: 13, color: 'var(--faint)' }}>{e.source}</span>
                </div>
              ))}
            </div>
          </div>

          <aside style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card">
              <p className="muted" style={{ margin: 0, fontSize: 13 }}>{pack.label} paketi</p>
              <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 12 }}>
                {[[pack.topics.length, 'konu'], [pack.pastExams.length, 'sınav grubu'], [courseLessons.length, 'açık ders']].map(([v, k]) => (
                  <div key={k}><p className="serif" style={{ margin: 0, fontSize: 30, lineHeight: 1 }}>{v}</p><p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>{k}</p></div>
                ))}
              </div>
            </div>
            <div className="card" style={{ background: '#F5F8FC', boxShadow: 'none' }}>
              <p style={{ margin: 0, fontWeight: 600 }}>Çözümler nasıl hazırlanıyor?</p>
              <p className="muted" style={{ margin: '8px 0 0', fontSize: 14, lineHeight: 1.6 }}>Ozard her çözümü dersin çıkmış sınavlarından hazırlar; o dersi yüksek notla geçmiş bir öğrenci kontrol etmeden yayınlanmaz.</p>
            </div>
          </aside>
        </div>
      </section>
    </SitePage>
  );
}
