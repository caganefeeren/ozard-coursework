import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Mascot } from '../components/Site';
import { CoinIcon, FlameIcon } from '../components/AppShell';
import { findLesson, type ExprPart } from '../data/lessons';
import { xpRules } from '../data/pricing';
import { useProgress } from '../state/progress';

const Expr = ({ parts }: { parts: ExprPart[] }) => (
  <div className="expr">{parts.map((p, i) => <span key={i} className={p.c ?? ''}>{p.t}</span>)}</div>
);

export default function Lesson() {
  const { lessonId } = useParams();
  const lesson = findLesson(lessonId);
  const { progress, streak, addXp, finishLesson } = useProgress();

  const [step, setStep] = useState(-1);
  const [sel, setSel] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [firstTry, setFirstTry] = useState(true);
  const [hint, setHint] = useState(false);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [earned, setEarned] = useState(0);
  const [missedSteps, setMissedSteps] = useState<number[]>([]);
  const [result, setResult] = useState<{ streak: number; bonus: number } | null>(null);

  if (!lesson) {
    return <div className="narrow section center"><p className="h-3">Ders bulunamadı.</p><Link to="/yol/koc-math106" className="btn btn-oz" style={{ marginTop: 16 }}>Yola dön</Link></div>;
  }

  const n = lesson.steps.length;
  const isIntro = step < 0;
  const isDone = step >= n;
  const cur = lesson.steps[Math.min(Math.max(step, 0), n - 1)];
  const correct = checked && sel === cur.correct;
  const exitTo = '/yol/koc-math106';

  const check = () => {
    if (sel == null) return;
    setChecked(true);
    if (sel !== cur.correct && !missedSteps.includes(step)) setMissedSteps([...missedSteps, step]);
  };
  const advance = () => {
    if (!correct) { setSel(null); setChecked(false); setFirstTry(false); return; }
    const gain = firstTry ? xpRules.firstTry : xpRules.retry;
    setEarned((e) => e + gain);
    addXp(gain);
    if (step === n - 1) setResult(finishLesson(lesson.id, missedSteps));
    setStep(step + 1); setSel(null); setChecked(false); setFirstTry(true); setHint(false); setFlipped([]);
  };
  const restart = () => { setStep(-1); setSel(null); setChecked(false); setFirstTry(true); setHint(false); setFlipped([]); setEarned(0); setMissedSteps([]); setResult(null); };

  return (
    <div className="app" style={{ background: '#F3F7FC' }}>
      <div className="lesson" style={{ background: '#fff', minHeight: '100dvh' }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', paddingTop: 'calc(14px + var(--safe-top))' }}>
          <Link to={exitTo} aria-label="Kapat" style={{ width: 36, height: 36, display: 'grid', placeItems: 'center' }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </Link>
          <div className="progress" aria-label={`İlerleme ${Math.max(0, Math.min(step, n))} / ${n}`}>
            {lesson.steps.map((_, i) => <span key={i} className={i < step || isDone || (i === step && correct) ? 'on' : ''} />)}
          </div>
          <span title="Seri" style={{ display: 'flex', gap: 4, alignItems: 'center', fontWeight: 700, color: 'var(--orange)' }}><FlameIcon size={16} />{result?.streak ?? streak}</span>
          <Link to="/kredi" title="Kredi" style={{ display: 'flex', gap: 4, alignItems: 'center', fontWeight: 700, color: 'var(--blue)', textDecoration: 'none' }}><CoinIcon size={15} />{progress.credits}</Link>
        </header>

        {isIntro && (
          <>
            <main className="center" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 28px' }}>
              <Mascot size={110} />
              <p className="eyebrow" style={{ marginTop: 18 }}>Koç · MATH 106 · {lesson.exam}</p>
              <h1 className="serif" style={{ margin: '8px 0 0', fontSize: 36, lineHeight: 1.05 }}>{lesson.title}</h1>
              <p className="lead" style={{ maxWidth: 340, fontSize: 15 }}>{lesson.intro}</p>
              <div style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                <span style={{ padding: '8px 12px', borderRadius: 999, background: '#F5F8FC', color: 'var(--muted)' }}>+{n * xpRules.firstTry} XP</span>
                {streak > 0 && <span style={{ padding: '8px 12px', borderRadius: 999, background: '#FFF6EA', color: '#C76A12' }}>{streak} günlük seri</span>}
              </div>
            </main>
            <footer className="sheet"><button className="btn btn-chunk-dark chunk btn-block" style={{ height: 54 }} onClick={() => setStep(0)}>Başla</button></footer>
          </>
        )}

        {!isIntro && !isDone && (
          <>
            <main style={{ flex: 1, padding: '12px 22px 0' }}>
              <p className="eyebrow" style={{ color: cur.exam ? '#C2410C' : undefined }}>{cur.tag}</p>
              <h2 className="serif" style={{ margin: '10px 0 0', fontSize: 27, lineHeight: 1.15 }}>{cur.prompt}</h2>
              <Expr parts={cur.expr} />

              {cur.reveal && (
                <>
                  <p className="muted" style={{ margin: '16px 0 8px', fontSize: 13 }}>İkisinin de türevini al, ne oluyor bak:</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 10 }}>
                    {cur.reveal.map((c, i) => {
                      const open = flipped.includes(i);
                      return (
                        <button key={c.f} className={`reveal${open ? ' open' : ''}`} onClick={() => !open && setFlipped([...flipped, i])}>
                          <span className={`serif ${c.c}`} style={{ fontSize: 26 }}>{c.f}</span>
                          <span style={{ fontSize: 12, color: 'var(--faint)' }}>{open ? 'türevi' : 'türevini al'}</span>
                          <span className="serif" style={{ fontSize: 22 }}>{open ? c.d : '?'}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              <div role="radiogroup" aria-label="Seçenekler" style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cur.options.map((o, i) => {
                  const cls = checked && i === sel ? (correct ? 'right' : 'wrong') : i === sel ? 'selected' : '';
                  return (
                    <button key={o.text} role="radio" aria-checked={i === sel} className={`option chunk ${cls}`} onClick={() => !checked && setSel(i)}>{o.text}</button>
                  );
                })}
              </div>

              {hint && cur.hint && !cur.exam && (
                <div className="pop" style={{ marginTop: 14, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Mascot size={30} />
                  <p className="bubble">{cur.hint}</p>
                </div>
              )}
            </main>

            {!checked ? (
              <footer className="sheet" style={{ flexDirection: 'row', gap: 8 }}>
                {!cur.exam && !hint && cur.hint && <button className="btn btn-chunk-light chunk" style={{ height: 54 }} onClick={() => setHint(true)}>İpucu</button>}
                <button className="btn btn-chunk-dark chunk" style={{ flex: 1, height: 54 }} disabled={sel == null} onClick={check}>Kontrol et</button>
              </footer>
            ) : (
              <footer className={`sheet pop ${correct ? 'right' : 'wrong'}`} aria-live="polite">
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Mascot size={40} />
                  <div>
                    <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: correct ? 'var(--green-dark)' : '#C2302F' }}>
                      {correct ? (firstTry ? `Doğru! +${xpRules.firstTry} XP` : `Doğru. +${xpRules.retry} XP`) : 'Tam değil'}
                    </p>
                    <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.55, color: 'var(--text)' }}>{sel != null && cur.options[sel].feedback}</p>
                  </div>
                </div>
                <button className={`btn chunk ${correct ? 'btn-chunk-green' : 'btn-chunk-red'}`} style={{ height: 54 }} onClick={advance}>
                  {correct ? (step === n - 1 ? 'Bitir' : 'Devam') : 'Tekrar dene'}
                </button>
              </footer>
            )}
          </>
        )}

        {isDone && (
          <>
            <main className="center pop" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 28px' }}>
              <Mascot size={120} />
              <h2 className="serif" style={{ margin: '16px 0 0', fontSize: 34 }}>{lesson.title} tamam.</h2>
              <div style={{ marginTop: 22, width: '100%', maxWidth: 340, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 }}>
                <div style={{ padding: '14px 8px', borderRadius: 16, background: '#F5F8FC' }}><p className="serif" style={{ margin: 0, fontSize: 26 }}>+{earned}</p><p className="muted" style={{ margin: '2px 0 0', fontSize: 12 }}>XP</p></div>
                <div style={{ padding: '14px 8px', borderRadius: 16, background: '#FFF6EA' }}><p className="serif" style={{ margin: 0, fontSize: 26, color: '#C76A12' }}>{result?.streak ?? streak}</p><p className="muted" style={{ margin: '2px 0 0', fontSize: 12 }}>günlük seri</p></div>
                <div style={{ padding: '14px 8px', borderRadius: 16, background: '#EEF5FE' }}>{result?.bonus ? <><p className="serif" style={{ margin: 0, fontSize: 26, color: '#1D63B8' }}>+{result.bonus}</p><p className="muted" style={{ margin: '2px 0 0', fontSize: 12 }}>seri kredisi</p></> : <><p className="serif" style={{ margin: 0, fontSize: 26, color: '#1D63B8' }}>{7 - ((result?.streak ?? 0) % 7)} gün</p><p className="muted" style={{ margin: '2px 0 0', fontSize: 12 }}>sonra +3 kredi</p></>}</div>
              </div>
              <p className="lead" style={{ fontSize: 14 }}>{missedSteps.length ? `Yanlış yaptığın ${missedSteps.length} adım karta dönüştü. Tekrar sekmesinde seni bekliyor.` : 'Hiç hata yok. Bu tip finalde çıkarsa hazırsın.'}</p>
            </main>
            <footer className="sheet">
              <Link to={exitTo} className="btn btn-chunk-dark chunk btn-block" style={{ height: 54 }}>Yola dön</Link>
              {missedSteps.length > 0 ? <Link to="/tekrar" className="btn btn-chunk-light chunk btn-block" style={{ height: 50 }}>Kartları şimdi tekrar et</Link> : <button className="btn btn-chunk-light chunk btn-block" style={{ height: 50 }} onClick={restart}>Baştan çöz</button>}
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
