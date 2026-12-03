import { Link, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { findCourse, math106FinalPath, type PathNode } from '../data/courses';
import { credits as creditRules } from '../data/pricing';
import { useProgress } from '../state/progress';

const offsets = [0, 70, 100, 70, 0, -70, -100, -70];
const palette = {
  done: ['#22A35A', '#15803D'],
  current: ['#4E9BF0', '#1D63B8'],
  locked: ['#E5E5E5', '#CFCFCF'],
  exam: ['#7C6CF0', '#5B4BD0'],
} as const;

function Node({ node, index, done }: { node: PathNode; index: number; done: boolean }) {
  const state = done && node.state === 'current' ? 'done' : node.state;
  const [bg, shade] = node.exam && state !== 'locked' ? palette.exam : palette[state];
  const size = node.exam ? { w: 84, h: 84, r: 24 } : { w: 72, h: 66, r: 999 };
  const style: React.CSSProperties = {
    width: size.w, height: size.h, borderRadius: size.r, background: bg,
    boxShadow: `0 6px 0 ${shade}${state === 'current' ? ', 0 0 0 8px #E3EFFD' : ''}`,
  };
  const icon = state === 'done' ? '✓' : state === 'locked' ? '' : node.exam ? '★' : '▶';
  const inner = <span aria-hidden="true">{icon}</span>;
  return (
    <div className="node-wrap" style={{ transform: `translateX(${offsets[index % offsets.length]}px)` }}>
      {state === 'current' && <span className="bob" style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue)', border: '2px solid #E5E5E5', borderRadius: 12, padding: '6px 12px' }}>BAŞLA</span>}
      {node.lessonId && state !== 'locked'
        ? <Link to={`/pratik/${node.lessonId}`} className="node chunk" style={style} aria-label={node.title}>{inner}</Link>
        : <span className="node" style={style} aria-label={`${node.title}${state === 'locked' ? ' (kilitli)' : ''}`}>{inner}</span>}
      <span style={{ fontSize: 13, fontWeight: 600, color: state === 'locked' ? 'var(--faint)' : 'var(--text)', maxWidth: 160, textAlign: 'center' }}>{node.title}</span>
    </div>
  );
}

export default function Path() {
  const { courseId } = useParams();
  const course = findCourse(courseId) ?? findCourse('koc-math106')!;
  const { progress } = useProgress();
  const missing = Math.max(0, creditRules.coursePrice - progress.credits);
  const totalLessons = math106FinalPath.reduce((n, u) => n + u.nodes.length, 0);
  const doneLessons = math106FinalPath.reduce((n, u) => n + u.nodes.filter((x) => x.state === 'done' || (x.lessonId && progress.completedLessons.includes(x.lessonId))).length, 0);
  const days = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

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
                <p style={{ margin: 0, fontSize: 12, letterSpacing: '0.06em', opacity: 0.8 }}>{unit.label}</p>
                <p className="serif" style={{ margin: '6px 0 0', fontSize: 26 }}>{unit.title}</p>
                <p style={{ margin: '6px 0 0', fontSize: 13, opacity: 0.8 }}>{unit.meta}</p>
              </div>
              <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
                {unit.nodes.map((n, i) => <Node key={n.title} node={n} index={i} done={!!n.lessonId && progress.completedLessons.includes(n.lessonId)} />)}
              </div>
            </section>
          ))}
        </main>

        <aside style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ border: '2px solid #E5E5E5', borderRadius: 20, padding: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{progress.streak} günlük seri</p>
              <p className="muted" style={{ margin: 0, fontSize: 13 }}>7. günde +3 kredi</p>
            </div>
            <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0,1fr))', gap: 6, textAlign: 'center' }}>
              {days.map((d, i) => (
                <div key={d}>
                  <span style={{ display: 'block', margin: '0 auto', width: 26, height: 26, borderRadius: '50%', ...(i < progress.streak % 7 || (progress.streak % 7 === 0 && progress.streak > 0) ? { background: '#F5A524', boxShadow: '0 3px 0 #D9831A' } : i === 6 ? { background: '#EEF5FE', border: '2px dashed var(--sky)' } : { background: '#EDEFF2' }) }} />
                  <p style={{ margin: '6px 0 0', fontSize: 11, color: 'var(--faint)' }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ border: '2px solid #E5E5E5', borderRadius: 20, padding: 18 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Finale kadar</p>
            <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>[X] gün · {totalLessons} dersin {doneLessons}’i bitti</p>
            <div style={{ marginTop: 12, height: 12, borderRadius: 99, background: '#EDEFF2', overflow: 'hidden' }}>
              <div style={{ width: `${Math.round((doneLessons / totalLessons) * 100)}%`, height: '100%', background: 'var(--green)', borderRadius: 99 }} />
            </div>
          </div>
          <Link to="/kredi" className="chunk" style={{ display: 'block', textDecoration: 'none', border: '2px solid #CFE2FA', boxShadow: '0 4px 0 #CFE2FA', background: '#F3F8FE', borderRadius: 20, padding: 18 }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#1D63B8' }}>{progress.credits} kredin var</p>
            <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.5, color: 'var(--text)' }}>
              {missing > 0 ? `${missing} kredi daha topla, yeni bir dersi bu dönem ücretsiz aç.` : 'Yeni bir ders açmaya yetecek kredin var.'} Çıkmış sınav yükle ya da arkadaşını davet et.
            </p>
          </Link>
        </aside>
      </div>
    </AppShell>
  );
}
