import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mascot } from '../components/Site';
import { courses, universities, type UniId } from '../data/courses';
import { daysUntil, formatDate, today, useProgress } from '../state/progress';

const times: [number, string, string][] = [[30, '30 dk', 'hafif'], [45, '45 dk', 'önerilen'], [60, '1 saat', 'yoğun'], [120, '2 saat', 'son hafta']];

const rowStyle = (on: boolean): React.CSSProperties => ({
  display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', height: 52, padding: '0 16px',
  borderRadius: 14, border: 0, cursor: 'pointer', textAlign: 'left', fontSize: 15,
  background: on ? '#F2F7FE' : '#fff', boxShadow: on ? 'inset 0 0 0 1.5px var(--blue)' : 'inset 0 0 0 1px var(--line)',
});

export default function Signup() {
  const navigate = useNavigate();
  const { progress, saveSetup } = useProgress();
  const [step, setStep] = useState(1);
  const [uni, setUni] = useState<UniId | null>(progress.uni);
  const [picked, setPicked] = useState<string[]>(progress.courses);
  const [time, setTime] = useState<number | null>(progress.dailyMinutes);
  const [examDate, setExamDate] = useState<string>(progress.examDate ?? '');

  const uniCourses = courses.filter((c) => c.uni === uni && c.status !== 'soon');
  const dateOk = !examDate || (daysUntil(examDate) ?? -1) >= 0;
  const ok = step === 1 ? !!uni : step === 2 ? picked.length > 0 : step === 3 ? !!time && dateOk : true;
  const plan = picked.length <= 1 ? 'tek sınav' : picked.length === 2 ? 'Premium 2' : picked.length <= 4 ? 'Premium 4' : 'Sınırsız';
  const finish = () => {
    saveSetup({ uni, courses: picked, dailyMinutes: time, examDate: examDate || null });
    navigate(picked.includes('koc-math106') || !picked.length ? '/yol/koc-math106' : `/ders/${picked[0]}`);
  };
  const days = daysUntil(examDate || null);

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
              <h1 className="serif" style={{ margin: '16px 0 0', fontSize: 32 }}>Final ne zaman?</h1>
              <label style={{ display: 'block', marginTop: 16, textAlign: 'left', fontSize: 13, color: 'var(--muted)' }}>Final tarihin
                <input type="date" className="input" min={today()} value={examDate} onChange={(e) => setExamDate(e.target.value)} style={{ marginTop: 6 }} />
              </label>
              <p style={{ margin: '6px 0 0', fontSize: 12, textAlign: 'left', color: dateOk ? 'var(--faint)' : 'var(--red)' }}>{!dateOk ? 'Geçmiş bir tarih seçtin.' : examDate ? `${days} gün kaldı.` : 'Bilmiyorsan boş bırak, sonra eklersin.'}</p>
              <p style={{ margin: '18px 0 0', fontSize: 13, textAlign: 'left', color: 'var(--muted)' }}>Günde ne kadar çalışabilirsin?</p>
              <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 8 }}>
                {times.map(([mins, label, meta]) => (
                  <button key={label} style={{ ...rowStyle(time === mins), flexDirection: 'column', justifyContent: 'center', height: 70 }} onClick={() => setTime(mins)}>
                    <span className="serif" style={{ fontSize: 22 }}>{label}</span><span style={{ fontSize: 12, color: 'var(--faint)' }}>{meta}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h1 className="serif" style={{ margin: '16px 0 0', fontSize: 32 }}>Planın hazır.</h1>
              <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>{universities.find((u) => u.id === uni)?.short} · günde {times.find((t) => t[0] === time)?.[1]}{examDate ? ` · final ${formatDate(examDate)}` : ''}</p>
              <div className="dash-list" style={{ marginTop: 10, textAlign: 'left' }}>
                {picked.map((id) => <div key={id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '12px 2px' }}><span>{courses.find((c) => c.id === id)?.code} · Final</span><span style={{ color: 'var(--faint)' }}>{id === 'koc-math106' ? 'İlk dersler açık' : 'Ocak’ta açılıyor'}</span></div>)}
              </div>
              <p style={{ margin: '14px 0 0', fontSize: 14, lineHeight: 1.55, color: 'var(--text)', textAlign: 'left' }}>Önerdiğimiz plan: <b>{plan}</b>. İlk dersler ücretsiz; ödeme yalnızca bir paketi açarken.</p>
              <button className="btn btn-chunk-dark chunk btn-block" style={{ marginTop: 16, height: 54 }} onClick={finish}>Planımı kaydet</button>
              <p style={{ margin: '12px 0 0', fontSize: 12, lineHeight: 1.5, color: 'var(--faint)' }}>Bu sürümde ilerlemen bu cihazda saklanır. Hesapla giriş yakında.</p>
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
