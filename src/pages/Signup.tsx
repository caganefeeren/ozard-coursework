import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mascot } from '../components/Site';
import { courses, universities, type UniId } from '../data/courses';

const times: [string, string][] = [['30 dk', 'hafif'], ['45 dk', 'önerilen'], ['1 saat', 'yoğun'], ['2 saat', 'son hafta']];

const rowStyle = (on: boolean): React.CSSProperties => ({
  display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', height: 52, padding: '0 16px',
  borderRadius: 14, border: 0, cursor: 'pointer', textAlign: 'left', fontSize: 15,
  background: on ? '#F2F7FE' : '#fff', boxShadow: on ? 'inset 0 0 0 1.5px var(--blue)' : 'inset 0 0 0 1px var(--line)',
});

export default function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [uni, setUni] = useState<UniId | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [time, setTime] = useState<string | null>(null);

  const uniCourses = courses.filter((c) => c.uni === uni && c.status !== 'soon');
  const ok = step === 1 ? !!uni : step === 2 ? picked.length > 0 : step === 3 ? !!time : true;
  const plan = picked.length <= 1 ? 'tek sınav' : picked.length === 2 ? 'Premium 2' : picked.length <= 4 ? 'Premium 4' : 'Sınırsız';
  const finish = () => navigate('/yol/koc-math106');

  return (
    <div className="sky" style={{ minHeight: '100dvh', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div className="clouds" style={{ position: 'absolute', inset: 'auto 0 0 0', height: 280 }} />
      <div style={{ position: 'relative', padding: '16px 24px', paddingTop: 'calc(16px + var(--safe-top))', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" className="logo" style={{ color: '#fff' }}>Ozard</Link>
        <Link to="/" aria-label="Kapat" className="btn btn-ghost-sky" style={{ width: 36, height: 36, padding: 0, borderRadius: 12 }}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </Link>
      </div>

      <div style={{ position: 'relative', flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '24px 20px 64px' }}>
        <div className="center" style={{ width: '100%', maxWidth: 440, background: '#fff', borderRadius: 28, padding: '28px 32px 32px', boxShadow: '0 30px 80px rgba(8,47,98,0.25)' }}>
          <Mascot size={74} />
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 10 }} aria-label={`Adım ${step} / 4`}>
            {[1, 2, 3, 4].map((i) => <span key={i} style={{ width: i === step ? 18 : 6, height: 6, borderRadius: 99, background: i <= step ? 'var(--blue)' : '#E5E5E5' }} />)}
          </div>

          {step === 1 && (
            <>
              <h1 className="serif" style={{ margin: '16px 0 0', fontSize: 32 }}>Hangi okuldasın?</h1>
              <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {universities.map((u) => {
                  const ready = courses.filter((c) => c.uni === u.id && c.status === 'ready').length;
                  return (
                    <button key={u.id} style={rowStyle(uni === u.id)} onClick={() => { setUni(u.id); setPicked([]); }}>
                      <span>{u.name}</span><span style={{ fontSize: 13, color: 'var(--faint)' }}>{ready ? `${ready} ders hazır` : 'Ocak’ta'}</span>
                    </button>
                  );
                })}
              </div>
              <p className="muted" style={{ margin: '16px 0 0', fontSize: 13 }}>Okulun yok mu? <Link to="/katki" style={{ color: 'var(--blue)', textDecoration: 'none' }}>Haber ver</Link></p>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="serif" style={{ margin: '16px 0 0', fontSize: 32 }}>Hangi derslerin var?</h1>
              <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>Birden fazla seçebilirsin.</p>
              <div className="chip-row" style={{ marginTop: 18 }}>
                {uniCourses.map((c) => {
                  const on = picked.includes(c.id);
                  return <button key={c.id} className="pill" aria-pressed={on} onClick={() => setPicked(on ? picked.filter((x) => x !== c.id) : [...picked, c.id])}>{c.code}</button>;
                })}
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="serif" style={{ margin: '16px 0 0', fontSize: 32 }}>Günde ne kadar?</h1>
              <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>Planı finale kalan güne göre kuralım.</p>
              <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 8 }}>
                {times.map(([label, meta]) => (
                  <button key={label} style={{ ...rowStyle(time === label), flexDirection: 'column', justifyContent: 'center', height: 76 }} onClick={() => setTime(label)}>
                    <span className="serif" style={{ fontSize: 22 }}>{label}</span><span style={{ fontSize: 12, color: 'var(--faint)' }}>{meta}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h1 className="serif" style={{ margin: '16px 0 0', fontSize: 32 }}>Planın hazır.</h1>
              <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>{universities.find((u) => u.id === uni)?.short} · günde {time} · önerimiz {plan}</p>
              <div className="dash-list" style={{ marginTop: 10, textAlign: 'left' }}>
                {picked.map((id) => <div key={id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '12px 2px' }}><span>{courses.find((c) => c.id === id)?.code} · Final</span><span style={{ color: 'var(--faint)' }}>İlk konu ücretsiz</span></div>)}
              </div>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn btn-oz" onClick={finish}>Google ile devam et</button>
                <button className="btn btn-oz" onClick={finish}>Apple ile devam et</button>
              </div>
              <p style={{ margin: '14px 0 0', fontSize: 12, lineHeight: 1.5, color: 'var(--faint)' }}>Devam ederek Kullanım Koşulları’nı ve Gizlilik Politikası’nı kabul edersin.</p>
            </>
          )}

          <div style={{ display: 'flex', gap: 8, marginTop: 22 }}>
            {step > 1 && <button className="btn" style={{ background: 'transparent', color: 'var(--muted)' }} onClick={() => setStep(step - 1)}>Geri</button>}
            {step < 4 && <button className="btn btn-chunk-dark chunk" style={{ flex: 1 }} disabled={!ok} onClick={() => ok && setStep(step + 1)}>Devam</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
