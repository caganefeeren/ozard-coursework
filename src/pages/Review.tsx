import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Mascot } from '../components/Site';
import { findLesson } from '../data/lessons';
import { useProgress } from '../state/progress';

/** Flashcards made from the steps the student got wrong. */
export default function Review() {
  const { progress, resolveCard } = useProgress();
  const [flipped, setFlipped] = useState(false);
  const [skip, setSkip] = useState(0);

  const cards = progress.missed
    .map((m) => ({ m, lesson: findLesson(m.lessonId) }))
    .filter((c) => c.lesson?.steps[c.m.step]?.review);
  const card = cards.length ? cards[skip % cards.length] : null;

  return (
    <AppShell back={{ to: '/yol/koc-math106', label: 'Yola dön' }} title={<span style={{ fontSize: 15, fontWeight: 600 }}>Tekrar</span>}>
      <main className="narrow" style={{ padding: '28px 20px 80px' }}>
        {!card ? (
          <div className="center" style={{ paddingTop: 40 }}>
            <Mascot size={110} />
            <h1 className="serif" style={{ margin: '16px 0 0', fontSize: 32 }}>Tekrar edilecek kart yok.</h1>
            <p className="lead" style={{ maxWidth: 380, margin: '10px auto 0' }}>Bir derste yanlış yaptığın her adım buraya kart olarak düşer. Sınavdan önce hepsini bir kez daha görürsün.</p>
            <Link to="/yol/koc-math106" className="btn btn-chunk-dark chunk" style={{ marginTop: 22, height: 52 }}>Derse devam et</Link>
          </div>
        ) : (() => {
          const step = card.lesson!.steps[card.m.step];
          const answer = step.review!;
          return (
            <>
              <p className="muted" style={{ margin: 0, fontSize: 14 }}>{cards.length} kart · {card.lesson!.title}</p>
              <button onClick={() => setFlipped(!flipped)} aria-label={flipped ? 'Soruyu göster' : 'Cevabı göster'}
                style={{ marginTop: 14, width: '100%', minHeight: 320, border: '2px solid #E5E5E5', boxShadow: '0 6px 0 #E5E5E5', borderRadius: 24, background: flipped ? '#F7FBF8' : '#fff', padding: 26, cursor: 'pointer', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
                <p className="eyebrow">{flipped ? 'Cevap' : step.tag}</p>
                {!flipped ? (
                  <>
                    <p className="serif" style={{ margin: '12px 0 0', fontSize: 26, lineHeight: 1.2 }}>{step.prompt}</p>
                    <div className="expr" style={{ width: '100%' }}>{step.expr ? step.expr.map((p, i) => <span key={i} className={p.c ?? ''}>{p.t}</span>) : card.lesson!.problem}</div>
                    <p className="muted" style={{ marginTop: 'auto', paddingTop: 16, fontSize: 13 }}>Önce kafandan cevapla, sonra karta dokun.</p>
                  </>
                ) : (
                  <>
                    <p className="serif" style={{ margin: '12px 0 0', fontSize: 30, color: 'var(--green-dark)' }}>{answer.answer}</p>
                    <p style={{ margin: '14px 0 0', fontSize: 16, lineHeight: 1.6, color: 'var(--text)' }}>{answer.why}</p>
                  </>
                )}
              </button>
              {flipped && (
                <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
                  <button className="btn btn-chunk-light chunk" style={{ flex: 1, height: 54 }} onClick={() => { setFlipped(false); setSkip(skip + 1); }}>Sonra tekrar</button>
                  <button className="btn btn-chunk-green chunk" style={{ flex: 1, height: 54 }} onClick={() => { setFlipped(false); resolveCard(card.m); }}>Biliyorum</button>
                </div>
              )}
            </>
          );
        })()}
      </main>
    </AppShell>
  );
}
