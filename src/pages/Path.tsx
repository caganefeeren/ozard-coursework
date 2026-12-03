import { Link, Navigate, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { findCourse, math106FinalPath, type PathNode } from '../data/courses';
import { credits as creditRules } from '../data/pricing';
import { daysUntil, formatDate, useProgress } from '../state/progress';

const offsets = [0, 70, 100, 70, 0, -70, -100, -70];

function Node({ node, index, done, current }: { node: PathNode; index: number; done: boolean; current: boolean }) {
  const playable = !!node.lessonId;
  const [bg, shade] = done ? ['#22A35A', '#15803D'] : playable ? ['#4E9BF0', '#1D63B8'] : ['#FFFFFF', '#E5E5E5'];
  const size = node.exam ? { w: 80, h: 80, r: 24 } : { w: 72, h: 66, r: 999 };
  const style: React.CSSProperties = {
    width: size.w, height: size.h, borderRadius: size.r, background: bg,
    border: playable ? 0 : '2px dashed #D4D4D4', color: playable ? '#fff' : 'var(--faint)',
    boxShadow: playable ? `0 6px 0 ${shade}${current ? ', 0 0 0 8px #E3EFFD' : ''}` : 'none',
  };
  const icon = done ? '✓' : playable ? '▶' : node.exam ? '★' : '·';
  return (
    <div className="node-wrap" style={{ transform: `translateX(${offsets[index % offsets.length]}px)` }}>
      {current && <span className="bob" style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue)', border: '2px solid #E5E5E5', borderRadius: 12, padding: '6px 12px' }}>{done ? 'TEKRAR' : 'BAŞLA'}</span>}
      {playable
        ? <Link to={`/pratik/${node.lessonId}`} className="node chunk" style={style} aria-label={`${node.title}${done ? ', tamamlandı' : ''}`}><span aria-hidden="true">{icon}</span></Link>
        : <span className="node" style={style} aria-label={`${node.title}, yakında`}><span aria-hidden="true">{icon}</span></span>}
      <span style={{ fontSize: 13, fontWeight: 600, color: playable ? 'var(--text)' : 'var(--faint)', maxWidth: 170, textAlign: 'center' }}>
        {node.title}{!playable && <span style={{ display: 'block', fontWeight: 400, fontSize: 12 }}>yakında</span>}
      </span>
    </div>
  );
}

export default function Path() {
  const { courseId } = useParams();
  const course = findCourse(courseId) ?? findCourse('koc-math106')!;
  const { progress, streak } = useProgress();
  const days = daysUntil(progress.examDate);
  // Only MATH 106 has a learning path so far; other courses show their "being prepared" page.
  if (course.id !== 'koc-math106') return <Navigate to={`/ders/${course.id}`} replace />;
  const playable = math106FinalPath.flatMap((u) => u.nodes).filter((n) => n.lessonId);
  const doneCount = playable.filter((n) => progress.completedLessons.includes(n.lessonId!)).length;
  const firstOpen = playable.find((n) => !progress.completedLessons.includes(n.lessonId!)) ?? playable[0];
  const toNextBonus = 7 - (streak % 7);

  return (
    <AppShell title={
      <Link to={`/ders/${course.id}`} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <span style={{ width: 26, height: 34, borderRadius: '4px 8px 8px 4px', background: course.color, boxShadow: 'inset 3px 0 0 rgba(0,0,0,0.15)' }} />
        <span style={{ fontSize: 15, fontWeight: 600 }}>{course.code} <span className="muted" style={{ fontWeight: 400 }}>· Final</span></span>
      </Link>
    }>
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '28px 20px 80px', display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
        <main style={{ flex: '999 1 420px', minWidth: 0 }}>
          {math106FinalPath.map((unit) => (
            <section key={unit.label} style={{ marginBottom: 36 }}>
              <div className="unit-banner" style={{ background: unit.color }}>
                <p style={{ margin: 0, fontSize: 12, letterSpacing: '0.06em', opacity: 0.85 }}>{unit.label}</p>
                <p className="serif" style={{ margin: '6px 0 0', fontSize: 26 }}>{unit.title}</p>
                <p style={{ margin: '6px 0 0', fontSize: 13, opacity: 0.85 }}>{unit.meta}</p>
              </div>
              <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
                {unit.nodes.map((n, i) => (
                  <Node key={n.title} node={n} index={i}
                    done={!!n.lessonId && progress.completedLessons.includes(n.lessonId)}
                    current={!!n.lessonId && n.lessonId === firstOpen?.lessonId} />
                ))}
              </div>
            </section>
          ))}
        </main>

        <aside style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ border: '2px solid #E5E5E5', borderRadius: 20, padding: 18 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Final</p>
            {days != null && days >= 0 ? (
              <>
                <p className="serif" style={{ margin: '8px 0 0', fontSize: 34, lineHeight: 1 }}>{days === 0 ? 'Bugün' : `${days} gün`}</p>
                <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>{formatDate(progress.examDate!)}</p>
              </>
            ) : (
              <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>Sınav tarihini eklersen geri sayım ve günlük plan burada görünür. <Link to="/kayit" style={{ color: 'var(--blue)', textDecoration: 'none' }}>Tarih ekle</Link></p>
            )}
            <div style={{ marginTop: 14, height: 10, borderRadius: 99, background: '#EDEFF2', overflow: 'hidden' }}>
              <div style={{ width: `${playable.length ? Math.round((doneCount / playable.length) * 100) : 0}%`, height: '100%', background: 'var(--green)', borderRadius: 99 }} />
            </div>
            <p className="muted" style={{ margin: '8px 0 0', fontSize: 13 }}>Açık {playable.length} dersin {doneCount}’i bitti. Diğerleri hazırlandıkça açılacak.</p>
          </div>

          <div style={{ border: '2px solid #E5E5E5', borderRadius: 20, padding: 18 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{streak > 0 ? `${streak} günlük seri` : 'Seri başlat'}</p>
            <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>
              {streak > 0 ? `${toNextBonus} gün daha devam edersen +${creditRules.streakBonus} kredi.` : `Bugün bir ders bitir, serin başlasın. Her 7 günde +${creditRules.streakBonus} kredi.`}
            </p>
            <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', gap: 6 }}>
              {Array.from({ length: 7 }, (_, i) => {
                const lit = i < streak % 7 || (streak > 0 && streak % 7 === 0);
                return <span key={i} style={{ height: 10, borderRadius: 99, background: lit ? '#F5A524' : '#EDEFF2' }} />;
              })}
            </div>
          </div>

          {progress.missed.length > 0 && (
            <Link to="/tekrar" className="chunk" style={{ display: 'block', textDecoration: 'none', border: '2px solid #E5E5E5', boxShadow: '0 4px 0 #E5E5E5', borderRadius: 20, padding: 18 }}>
              <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{progress.missed.length} kart tekrar bekliyor</p>
              <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>Yanlış yaptığın adımlar. Sınavdan önce bir kez daha gör.</p>
            </Link>
          )}

          <Link to="/kredi" className="chunk" style={{ display: 'block', textDecoration: 'none', border: '2px solid #CFE2FA', boxShadow: '0 4px 0 #CFE2FA', background: '#F3F8FE', borderRadius: 20, padding: 18 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#1D63B8' }}>{progress.credits} kredi</p>
            <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.5, color: 'var(--text)' }}>Çıkmış sınav yükleyerek ya da arkadaşını davet ederek kredi kazan; {creditRules.coursePrice} krediyle bir dersi aç.</p>
          </Link>
        </aside>
      </div>
    </AppShell>
  );
}
