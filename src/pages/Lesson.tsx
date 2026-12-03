import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Mascot } from '../components/Site';
import { CoinIcon, FlameIcon } from '../components/AppShell';
import { findLesson, gradedSteps, type ExprPart, type Lesson as LessonT, type NoteLine, type Step } from '../data/lessons';
import { xpRules } from '../data/pricing';
import { useProgress } from '../state/progress';

const Expr = ({ parts, small }: { parts: ExprPart[]; small?: boolean }) => (
  <div className="expr" style={small ? { fontSize: 24, padding: 14 } : undefined}>{parts.map((p, i) => <span key={i} className={p.c ?? ''}>{p.t}</span>)}</div>
);

/** The running solution, written like a notebook page. */
function Notebook({ lesson, lines, fresh, closed }: { lesson: LessonT; lines: NoteLine[]; fresh: number; closed?: boolean }) {
  return (
    <div className="notebook" aria-label="Çözüm defteri">
      <p className="nb-head">Çözüm · {lesson.problem}</p>
      {lines.length === 0 && <p className="nb-empty">Çözdükçe satırlar buraya yazılacak.</p>}
      {lines.map((l, i) => (
        <div key={i} className={`nb-line${i === fresh ? ' fresh' : ''}`}>
          <span className="nb-math">{l.math}</span>
          <span className="nb-label">{l.label}</span>
        </div>
      ))}
      {closed && (
        <div className="nb-closed">
          <p style={{ margin: 0, fontWeight: 600, fontSize: 15 }}>Sınav modu</p>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--muted)' }}>Defter kapalı, ipucu yok. Finaldeki gibi.</p>
        </div>
      )}
    </div>
  );
}

function Confetti() {
  const colors = ['#4E9BF0', '#22A35A', '#F5A524', '#7C6CF0', '#E5484D'];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 100}%`, background: colors[i % colors.length], animationDelay: `${(i % 9) * 0.07}s`, animationDuration: `${1.4 + (i % 5) * 0.2}s` }} />
      ))}
    </div>
  );
}

export default function Lesson() {
  const { lessonId } = useParams();
  const lesson = findLesson(lessonId);
  const { progress, streak, addXp, finishLesson } = useProgress();

  const [step, setStep] = useState(-1);
  const [sel, setSel] = useState<number | null>(null);
  const [slots, setSlots] = useState<(string | null)[]>([]);
  const [order, setOrder] = useState<string[]>([]);
  const [shown, setShown] = useState(1);
  const [checked, setChecked] = useState(false);
  const [tries, setTries] = useState(0);
  const [gaveUp, setGaveUp] = useState(false);
  const [hint, setHint] = useState(false);
  const [earned, setEarned] = useState(0);
  const [clean, setClean] = useState(0);
  const [missedSteps, setMissedSteps] = useState<number[]>([]);
  const [result, setResult] = useState<{ streak: number; bonus: number } | null>(null);
  const [nbOpen, setNbOpen] = useState(false);
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});

  useEffect(() => {
    const h = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  if (!lesson) {
    return <div className="narrow section center"><p className="h-3">Ders bulunamadı.</p><Link to="/yol/koc-math106" className="btn btn-oz" style={{ marginTop: 16 }}>Yola dön</Link></div>;
  }

  const n = lesson.steps.length;
  const graded = gradedSteps(lesson);
  const isIntro = step < 0;
  const isDone = step >= n;
  const cur: Step = lesson.steps[Math.min(Math.max(step, 0), n - 1)];
  const exitTo = '/yol/koc-math106';

  const isRight = (): boolean => {
    switch (cur.kind) {
      case 'choice': case 'pick': return sel === cur.correct;
      case 'slots': return cur.answers.every((a, i) => slots[i] === a);
      case 'order': return cur.answer.every((a, i) => order[i] === a);
      default: return true;
    }
  };
  const ready = (): boolean => {
    switch (cur.kind) {
      case 'choice': case 'pick': return sel != null;
      case 'slots': return cur.answers.every((_, i) => slots[i]);
      case 'order': return order.length === cur.items.length;
      default: return true;
    }
  };
  const correct = checked && isRight();

  // Notebook: lines from solved steps (the current one too, once it is right).
  const solvedUpTo = isDone ? n : correct ? step + 1 : step;
  const nbLines = lesson.steps.slice(0, Math.max(0, solvedUpTo)).flatMap((s) => (s.note ? [s.note] : []));
  const fresh = correct && cur.note ? nbLines.length - 1 : -1;

  const resetStep = () => { setSel(null); setSlots([]); setOrder([]); setShown(1); setChecked(false); setTries(0); setGaveUp(false); setHint(false); };

  const check = () => {
    if (!ready() || checked) return;
    setChecked(true);
    if (!isRight() && !missedSteps.includes(step)) setMissedSteps([...missedSteps, step]);
  };

  const retry = () => {
    setChecked(false); setTries(tries + 1);
    if (cur.kind === 'choice' || cur.kind === 'pick') setSel(null);
    // Keep what was right, clear what was wrong.
    if (cur.kind === 'slots') setSlots(cur.answers.map((a, i) => (slots[i] === a ? a : null)));
    if (cur.kind === 'order') { const keep: string[] = []; for (let i = 0; i < order.length && order[i] === cur.answer[i]; i++) keep.push(order[i]); setOrder(keep); }
  };

  const reveal = () => {
    if (cur.kind === 'choice' || cur.kind === 'pick') setSel(cur.correct);
    if (cur.kind === 'slots') setSlots(cur.answers);
    if (cur.kind === 'order') setOrder(cur.answer);
    setGaveUp(true); setChecked(true);
  };

  const next = () => {
    if (cur.kind !== 'derive') {
      const gain = gaveUp ? 0 : tries === 0 ? xpRules.firstTry : xpRules.retry;
      if (gain) { setEarned((e) => e + gain); addXp(gain); }
      if (tries === 0 && !gaveUp) setClean((c) => c + 1);
    }
    if (step === n - 1) setResult(finishLesson(lesson.id, missedSteps));
    setStep(step + 1); resetStep(); setNbOpen(false);
  };

  const restart = () => { setStep(-1); resetStep(); setEarned(0); setClean(0); setMissedSteps([]); setResult(null); };

  const primary = () => {
    if (isIntro) return setStep(0);
    if (isDone) return;
    if (cur.kind === 'derive') return shown < cur.lines.length ? setShown(shown + 1) : next();
    if (!checked) return check();
    return correct ? next() : retry();
  };

  keyRef.current = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Enter') { e.preventDefault(); primary(); return; }
    if (isIntro || isDone || checked) return;
    const k = Number(e.key);
    if (!Number.isInteger(k) || k < 1) return;
    if (cur.kind === 'choice' && k <= cur.options.length) setSel(k - 1);
    if (cur.kind === 'pick' && k <= cur.factors.length) setSel(k - 1);
    if (cur.kind === 'slots' && k <= cur.tiles.length) placeTile(cur.tiles[k - 1]);
    if (cur.kind === 'order' && k <= cur.items.length) toggleOrder(cur.items[k - 1].id);
  };

  function placeTile(t: string) {
    if (cur.kind !== 'slots' || checked || slots.includes(t)) return;
    const i = cur.answers.findIndex((_, j) => !slots[j]);
    if (i < 0) return;
    const nextSlots = cur.answers.map((_, j) => slots[j] ?? null);
    nextSlots[i] = t; setSlots(nextSlots);
  }
  function toggleOrder(id: string) {
    if (checked) return;
    setOrder(order.includes(id) ? order.filter((x) => x !== id) : [...order, id]);
  }

  const feedback = (): string => {
    if (!checked) return '';
    switch (cur.kind) {
      case 'choice': return sel != null ? cur.options[sel].feedback : '';
      case 'pick': return sel != null ? cur.outcomes[sel].feedback : '';
      case 'slots': return correct ? cur.okFeedback : cur.answers.map((a, i) => (slots[i] === a ? '' : cur.why[i])).filter(Boolean).join(' ');
      case 'order': return correct ? cur.okFeedback : cur.badFeedback;
      default: return '';
    }
  };

  const headline = correct
    ? gaveUp ? 'Doğru cevap bu' : tries === 0 ? `Doğru! +${xpRules.firstTry} XP` : `Doğru. +${xpRules.retry} XP`
    : 'Tam değil';

  const nbClosed = !isIntro && !isDone && !!cur.exam;

  return (
    <div className="app" style={{ background: '#F3F7FC' }}>
      <div className="lesson-wrap">
        <header className="lesson-head">
          <Link to={exitTo} aria-label="Kapat" style={{ width: 36, height: 36, display: 'grid', placeItems: 'center', flex: 'none' }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#737373" strokeWidth="2"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </Link>
          <span className="hide-sm" style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap' }}>{lesson.title}</span>
          <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={n} aria-valuenow={Math.max(0, Math.min(solvedUpTo, n))} aria-label="İlerleme">
            {lesson.steps.map((s, i) => <span key={i} className={`${i < solvedUpTo ? 'on' : ''}${s.exam ? ' ex' : ''}`} />)}
          </div>
          <span title="Seri" style={{ display: 'flex', gap: 4, alignItems: 'center', fontWeight: 700, color: 'var(--orange)' }}><FlameIcon size={16} />{result?.streak ?? streak}</span>
          <Link to="/kredi" title="Kredi" style={{ display: 'flex', gap: 4, alignItems: 'center', fontWeight: 700, color: 'var(--blue)', textDecoration: 'none' }}><CoinIcon size={15} />{progress.credits}</Link>
        </header>

        <div className="lesson-cols">
          <div className="lesson-main">
            {isIntro && (
              <>
                <main className="pop" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 24px', textAlign: 'center' }}>
                  <Mascot size={104} />
                  <p className="eyebrow" style={{ marginTop: 18 }}>Koç · MATH 106 · {lesson.exam}</p>
                  <h1 className="serif" style={{ margin: '8px 0 0', fontSize: 40, lineHeight: 1.05 }}>{lesson.title}</h1>
                  <p className="lead" style={{ maxWidth: 360, fontSize: 15, margin: '12px auto 0' }}>{lesson.intro}</p>
                  <div className="expr" style={{ width: '100%', maxWidth: 360 }}>{lesson.problem}</div>
                  <ul className="goals">
                    {lesson.goals.map((g) => <li key={g}>{g}</li>)}
                  </ul>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, fontSize: 13 }}>
                    <span className="chip">{n} adım · ~{lesson.minutes} dk</span>
                    <span className="chip">+{graded * xpRules.firstTry} XP’ye kadar</span>
                    {streak > 0 && <span className="chip" style={{ background: '#FFF6EA', color: '#C76A12' }}>{streak} günlük seri</span>}
                  </div>
                </main>
                <footer className="sheet">
                  <button className="btn btn-chunk-dark chunk btn-block" style={{ height: 54 }} onClick={() => setStep(0)}>Başla</button>
                  <p className="hide-sm" style={{ margin: 0, textAlign: 'center', fontSize: 12, color: 'var(--faint)' }}>Klavye: 1–5 seçer, Enter kontrol eder.</p>
                </footer>
              </>
            )}

            {!isIntro && !isDone && (
              <>
                <main key={step} className={`pop${checked && !correct ? ' shake' : ''}`} style={{ flex: 1, padding: '8px 22px 20px' }}>
                  {nbLines.length > 0 && !cur.exam && (
                    <button className="notebook-mini" onClick={() => setNbOpen(!nbOpen)} aria-expanded={nbOpen}>
                      <span>Çözüm defteri · {nbLines.length} satır</span><span aria-hidden="true">{nbOpen ? '−' : '+'}</span>
                    </button>
                  )}
                  {nbOpen && !cur.exam && <div className="notebook-mini-body"><Notebook lesson={lesson} lines={nbLines} fresh={fresh} /></div>}

                  <p className="eyebrow" style={{ color: cur.exam ? '#C2410C' : undefined, marginTop: 10 }}>{cur.tag}</p>
                  <h2 className="serif" style={{ margin: '10px 0 0', fontSize: 28, lineHeight: 1.15 }}>{cur.prompt}</h2>
                  {cur.sub && <p className="muted" style={{ margin: '8px 0 0', fontSize: 14 }}>{cur.sub}</p>}
                  {cur.expr && <Expr parts={cur.expr} small={cur.kind === 'slots'} />}

                  {cur.kind === 'derive' && (
                    <div className="derive">
                      {cur.lines.map((l, i) => i < shown
                        ? <div key={i} className="derive-line pop"><span className="nb-label" style={{ position: 'static' }}>{i + 1} · {l.label}</span><span className="serif" style={{ fontSize: 24 }}>{l.math}</span></div>
                        : <button key={i} className="derive-line hidden" onClick={() => i === shown && setShown(shown + 1)} aria-label={`${i + 1}. satırı aç`}><span>{i + 1}</span><span>{i === shown ? 'Dokun, aç' : ''}</span></button>)}
                      {shown >= cur.lines.length && <p className="bubble pop" style={{ marginTop: 6 }}>{cur.outro}</p>}
                    </div>
                  )}

                  {cur.kind === 'choice' && (
                    <div role="radiogroup" aria-label="Seçenekler" style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {cur.options.map((o, i) => {
                        const cls = checked && i === sel ? (correct ? 'right' : 'wrong') : i === sel ? 'selected' : '';
                        return (
                          <button key={o.text} role="radio" aria-checked={i === sel} className={`option chunk ${cls}`} onClick={() => !checked && setSel(i)}>
                            <span className="key hide-sm">{i + 1}</span><span className="serif" style={{ fontSize: 20 }}>{o.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {cur.kind === 'pick' && (() => {
                    const o = sel != null ? cur.outcomes[sel] : null;
                    return (
                      <>
                        <div className="expr pick-expr">
                          {cur.layout.map((p, i) => typeof p === 'string'
                            ? <span key={i}>{p}</span>
                            : <button key={i} className={`factor${sel == null ? '' : sel === p ? ' as-u' : ' as-dv'}`} onClick={() => !checked && setSel(p)} aria-pressed={sel === p}>
                                <span className="factor-tag">{sel == null ? 'dokun' : sel === p ? 'u' : 'dv'}</span>{cur.factors[p]}
                              </button>)}
                        </div>
                        <div className={`pick-preview${o ? (o.good ? ' good' : ' bad') : ''}`}>
                          {!o ? <p style={{ margin: 0, color: 'var(--faint)', fontSize: 14, textAlign: 'center' }}>Bir parçaya dokun; diğeri dv olur.</p> : (
                            <>
                              <div className="pp-grid">
                                <span className="pp-k">u</span><span className="serif u">{cur.factors[sel!]}</span><span className="pp-arrow">türev →</span><span className="serif">du = {o.du}</span>
                                <span className="pp-k">dv</span><span className="serif v">{o.dv}</span><span className="pp-arrow">integral →</span><span className="serif">v = {o.v}</span>
                              </div>
                              <div className="pp-rest">
                                <span style={{ fontSize: 13, color: 'var(--muted)' }}>Kalan integral</span>
                                <span className="serif" style={{ fontSize: 22 }}>{o.rest}</span>
                                <span className={`verdict ${o.good ? 'good' : 'bad'}`}>{o.good ? '↓' : '↑'} {o.verdict}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </>
                    );
                  })()}

                  {cur.kind === 'order' && (
                    <>
                      <ol className="order-list">
                        {cur.answer.map((_, i) => {
                          const id = order[i];
                          const it = cur.items.find((x) => x.id === id);
                          const state = checked && id ? (id === cur.answer[i] ? ' right' : ' wrong') : '';
                          return (
                            <li key={i}>
                              {it
                                ? <button className={`order-row filled${state}`} onClick={() => toggleOrder(it.id)} aria-label={`${it.label}, çıkar`}><span className="order-num">{i + 1}</span><span style={{ flex: 1, textAlign: 'left', fontWeight: 600 }}>{it.label}</span><span className="serif" style={{ fontSize: 19, color: 'var(--muted)' }}>{it.ex}</span></button>
                                : <div className="order-row"><span className="order-num" style={{ opacity: 0.5 }}>{i + 1}</span><span style={{ color: 'var(--faint)', fontSize: 14 }}>{i === 0 ? 'en önce u olan' : i === cur.answer.length - 1 ? 'en son' : ''}</span></div>}
                            </li>
                          );
                        })}
                      </ol>
                      {order.length < cur.items.length && <div className="tiles">
                        {cur.items.map((it, i) => (
                          <button key={it.id} className={`tile tile-sm${order.includes(it.id) ? ' used' : ''}`} onClick={() => toggleOrder(it.id)}>
                            <span className="key hide-sm">{i + 1}</span><span style={{ fontFamily: 'var(--sans)', fontSize: 14, fontWeight: 600 }}>{it.label}</span><span style={{ fontSize: 17, color: 'var(--muted)' }}>{it.ex}</span>
                          </button>
                        ))}
                      </div>}
                    </>
                  )}

                  {cur.kind === 'slots' && (
                    <>
                      <div className="slots-box">
                        {cur.rows.map((row, r) => (
                          <div key={r} className="slots-row">
                            {row.map((p, i) => {
                              if (typeof p === 'string') return <span key={i} style={{ whiteSpace: 'pre' }}>{p}</span>;
                              const v = slots[p];
                              const state = checked && v ? (v === cur.answers[p] ? ' right' : ' wrong') : v ? ' filled' : '';
                              return <button key={i} className={`slot${state}`} onClick={() => { if (checked || !v) return; const s = [...slots]; s[p] = null; setSlots(s); }} aria-label={v ? `${v}, çıkar` : 'Boş'}>{v ?? ''}</button>;
                            })}
                          </div>
                        ))}
                      </div>
                      <div className="tiles">
                        {cur.tiles.map((t, i) => (
                          <button key={t} className={`tile${slots.includes(t) ? ' used' : ''}`} onClick={() => placeTile(t)}>
                            <span className="key hide-sm">{i + 1}</span>{t}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {hint && cur.hint && !cur.exam && (
                    <div className="pop" style={{ marginTop: 16, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <Mascot size={30} />
                      <p className="bubble">{cur.hint}</p>
                    </div>
                  )}
                </main>

                {cur.kind === 'derive' ? (
                  <footer className="sheet">
                    <button className="btn btn-chunk-dark chunk btn-block" style={{ height: 54 }} onClick={primary}>{shown < cur.lines.length ? 'Sonraki satır' : 'Devam'}</button>
                  </footer>
                ) : !checked ? (
                  <footer className="sheet" style={{ flexDirection: 'row', gap: 8 }}>
                    {!cur.exam && !hint && cur.hint && <button className="btn btn-chunk-light chunk" style={{ height: 54 }} onClick={() => setHint(true)}>İpucu</button>}
                    <button className="btn btn-chunk-dark chunk" style={{ flex: 1, height: 54 }} disabled={!ready()} onClick={check}>Kontrol et</button>
                  </footer>
                ) : (
                  <footer className={`sheet pop ${correct ? 'right' : 'wrong'}`} aria-live="polite">
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <Mascot size={40} />
                      <div>
                        <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: correct ? 'var(--green-dark)' : '#C2302F' }}>{headline}</p>
                        <p style={{ margin: '4px 0 0', fontSize: 14, lineHeight: 1.55, color: 'var(--text)' }}>{correct ? feedback().replace(/^Doğru\.\s*/, '') : feedback()}</p>
                        {!correct && cur.kind === 'order' && <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--muted)' }}>Doğru başlayan kısım yerinde kalır.</p>}
                      </div>
                    </div>
                    {correct
                      ? <button className="btn chunk btn-chunk-green" style={{ height: 54 }} onClick={next}>{step === n - 1 ? 'Bitir' : 'Devam'}</button>
                      : <div style={{ display: 'flex', gap: 8 }}>
                          <button className="btn chunk btn-chunk-light" style={{ height: 54 }} onClick={reveal}>Cevabı göster</button>
                          <button className="btn chunk btn-chunk-red" style={{ flex: 1, height: 54 }} onClick={retry}>Tekrar dene</button>
                        </div>}
                  </footer>
                )}
              </>
            )}

            {isDone && (
              <>
                <Confetti />
                <main className="pop" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 22px', textAlign: 'center' }}>
                  <Mascot size={104} />
                  <h2 className="serif" style={{ margin: '14px 0 0', fontSize: 34 }}>{lesson.title} tamam.</h2>
                  <p className="lead" style={{ fontSize: 15, margin: '8px auto 0', maxWidth: 380 }}>
                    {missedSteps.length ? `${graded} sorudan ${clean} tanesini ilk denemede bildin. Kaçırdığın ${missedSteps.length} adım karta dönüştü.` : `${graded} sorunun hepsi ilk denemede. Bu tip finalde çıkarsa hazırsın.`}
                  </p>
                  <div style={{ marginTop: 20, width: '100%', maxWidth: 380, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 }}>
                    <div className="stat"><p className="serif">+{earned}</p><p>XP</p></div>
                    <div className="stat" style={{ background: '#FFF6EA' }}><p className="serif" style={{ color: '#C76A12' }}>{result?.streak ?? streak}</p><p>günlük seri</p></div>
                    <div className="stat" style={{ background: '#EEF5FE' }}>{result?.bonus ? <><p className="serif" style={{ color: '#1D63B8' }}>+{result.bonus}</p><p>seri kredisi</p></> : <><p className="serif" style={{ color: '#1D63B8' }}>{7 - ((result?.streak ?? 0) % 7)} gün</p><p>sonra +3 kredi</p></>}</div>
                  </div>
                  <div style={{ width: '100%', maxWidth: 420, marginTop: 22, textAlign: 'left' }} className="done-notebook">
                    <Notebook lesson={lesson} lines={nbLines} fresh={-1} />
                  </div>
                  <p className="muted" style={{ fontSize: 13, marginTop: 14 }}>Sıradaki: {lesson.next} · hazırlanıyor</p>
                </main>
                <footer className="sheet">
                  {missedSteps.length > 0
                    ? <Link to="/tekrar" className="btn btn-chunk-dark chunk btn-block" style={{ height: 54 }}>Kartları tekrar et ({missedSteps.length})</Link>
                    : <Link to={exitTo} className="btn btn-chunk-dark chunk btn-block" style={{ height: 54 }}>Yola dön</Link>}
                  <div style={{ display: 'flex', gap: 8 }}>
                    {missedSteps.length > 0 && <Link to={exitTo} className="btn btn-chunk-light chunk" style={{ flex: 1, height: 50 }}>Yola dön</Link>}
                    <button className="btn btn-chunk-light chunk" style={{ flex: 1, height: 50 }} onClick={restart}>Baştan çöz</button>
                  </div>
                </footer>
              </>
            )}
          </div>

          {!isIntro && !isDone && (
            <aside className="notebook-side">
              <Notebook lesson={lesson} lines={nbLines} fresh={fresh} closed={nbClosed} />
              {!nbClosed && <p style={{ margin: '12px 4px 0', fontSize: 12, color: 'var(--faint)' }}>Her adımı çözdükçe satır eklenir. Sonunda tam çözüm elinde olur.</p>}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
