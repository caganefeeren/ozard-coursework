import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SitePage } from '../components/Site';
import { recommendation, tiers } from '../data/pricing';

const rows: [string, string, string, string, string][] = [
  ['Ders', '1 sınav', '2', '4', 'Hepsi'],
  ['Özetler ve çözümlü sorular', '✓', '✓', '✓', '✓'],
  ['Adım adım pratik dersleri', '✓', '✓', '✓', '✓'],
  ['Süreli prova sınavı', '✓', '✓', '✓', '✓'],
  ['Sınav gününe göre plan', '✓', '✓', '✓', '✓'],
  ['Ozard’a sor, kartlar, podcast', '✓', '✓', '✓', '✓'],
  ['Dönem içinde ders değiştirme', '—', '✓', '✓', 'Gerekmez'],
  ['Kendi materyalinle sınırsız Ozard', '—', '—', '—', '✓'],
];

const faq = [
  ['Dönemlik ile aylık farkı ne?', 'Dönemlik plan dönem sonuna kadar geçerli, finaller ve bütünleme dahil; 4 aylık aylık ödemeden yaklaşık %15–20 ucuz. Aylık plan her ay yenilenir, istediğin zaman iptal edersin.'],
  ['Abonelik kendiliğinden yenilenir mi?', 'Aylık plan her ay yenilenir. Yenilemeden önce iptal edersen erişimin ödediğin dönemin sonuna kadar sürer.'],
  ['Tek sınav aldım, Premium’a geçebilir miyim?', 'Evet. Ödediğin tutar Premium fiyatından düşülür.'],
  ['Kredilerle ders açabilir miyim?', 'Evet. Çıkmış sınav ya da syllabus yükleyerek, arkadaşını davet ederek ve serini koruyarak kredi kazanırsın. 20 krediyle bir dersi o dönem için açarsın.'],
  ['İade var mı?', '[İADE KOŞULLARI]'],
];

export default function Pricing() {
  const [term, setTerm] = useState(true);
  const [count, setCount] = useState(2);
  const [code, setCode] = useState('');
  const [codeMsg, setCodeMsg] = useState('');
  const rec = recommendation[count];

  return (
    <SitePage>
      <section className="center" style={{ padding: '80px 24px 0' }}>
        <p className="eyebrow">Ozard Sınav</p>
        <h1 className="h-1" style={{ marginTop: 14 }}>Kaç dersin varsa,<br />o kadar öde.</h1>
        <p className="lead" style={{ maxWidth: 520, margin: '18px auto 0' }}>Her planda aynı araçlar. Fiyatlar her üniversitede aynı.</p>
        <div className="seg" role="group" aria-label="Ödeme dönemi" style={{ marginTop: 28 }}>
          <button aria-pressed={term} onClick={() => setTerm(true)}>Dönemlik</button>
          <button aria-pressed={!term} onClick={() => setTerm(false)}>Aylık</button>
        </div>
      </section>

      <section style={{ padding: '40px 24px 0' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {tiers.map((t) => {
            const price = term || !t.monthPrice ? t.termPrice : t.monthPrice;
            const per = !t.monthPrice ? 'tek seferlik' : term ? 'dönem başına' : 'ay başına';
            return (
              <div key={t.id} className={t.best ? 'grain-blue' : 'card'} style={{ display: 'flex', flexDirection: 'column', borderRadius: 24, padding: 26, color: t.best ? '#fff' : undefined, boxShadow: t.best ? '0 -20px 44px -30px rgba(8,47,98,0.5)' : undefined }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: 26 }}>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{t.name}</p>
                  {t.best && <span style={{ fontSize: 12, background: 'rgba(255,255,255,0.22)', padding: '4px 10px', borderRadius: 999 }}>En iyi değer</span>}
                </div>
                <p className="serif" style={{ margin: '18px 0 0', fontSize: 46, lineHeight: 1 }}>{price}</p>
                <p style={{ margin: '6px 0 0', fontSize: 14, opacity: 0.7 }}>{per}</p>
                <p style={{ margin: '16px 0 0', fontSize: 14, lineHeight: 1.55, opacity: 0.85, flexGrow: 1 }}>{t.desc}</p>
                <Link to="/kayit" className={`btn ${t.best ? 'btn-oz' : 'btn-dark'}`} style={{ marginTop: 22 }}>{t.id === 'single' ? 'Sınav seç' : t.name}</Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="center" style={{ padding: '72px 24px 0' }}>
        <p className="serif" style={{ margin: 0, fontSize: 28 }}>Bu dönem kaç derse yardım lazım?</p>
        <div className="chip-row" role="group" aria-label="Ders sayısı" style={{ marginTop: 18 }}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button key={n} className="pill" aria-pressed={n === count} style={{ width: 52, justifyContent: 'center', borderRadius: 14, height: 48 }} onClick={() => setCount(n)}>{n === 6 ? '6+' : n}</button>
          ))}
        </div>
        <p className="lead" style={{ maxWidth: 560, margin: '18px auto 0', fontSize: 15 }}><b style={{ color: 'var(--ink)' }}>{rec.name}.</b> {rec.why}</p>
      </section>

      <section style={{ padding: '80px 24px 0' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <h2 className="serif" style={{ margin: 0, fontSize: 32 }}>Karşılaştır</h2>
          <div style={{ marginTop: 16, overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: 720, borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--subtle)' }}>
                  <th style={{ padding: '12px 4px', fontWeight: 400 }}><span className="sr-only">Özellik</span></th>
                  {tiers.map((t) => <th key={t.id} style={{ padding: 12, fontWeight: 500 }}>{t.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map(([f, ...cells]) => (
                  <tr key={f} style={{ borderTop: '1px dashed var(--dash)' }}>
                    <td style={{ padding: '14px 4px', color: 'var(--ink-2)' }}>{f}</td>
                    {cells.map((c, i) => <td key={i} style={{ padding: '14px 12px', color: 'var(--muted)' }}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section style={{ padding: '72px 24px 0' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between', borderRadius: 22, padding: 28, background: '#F5F8FC' }}>
          <div style={{ flex: '1 1 360px' }}>
            <p style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Devlet üniversitesindeysen</p>
            <p className="muted" style={{ margin: '6px 0 0', fontSize: 14 }}>Kulübünden ya da kampüs elçimizden aldığın kodu gir.</p>
          </div>
          <form style={{ display: 'flex', gap: 8, flex: '1 1 340px', maxWidth: 440 }} onSubmit={(e) => { e.preventDefault(); setCodeMsg(code ? `“${code}” ödeme ekranında uygulanacak: [İNDİRİM ORANI]` : ''); }}>
            <label style={{ flex: 1 }}><span className="sr-only">İndirim kodu</span><input className="input" value={code} onChange={(e) => { setCode(e.target.value); setCodeMsg(''); }} placeholder="İndirim kodu" style={{ height: 48 }} /></label>
            <button className="btn btn-dark" type="submit">Uygula</button>
          </form>
          {codeMsg && <p style={{ margin: 0, width: '100%', fontSize: 14, color: '#166534' }}>{codeMsg}</p>}
        </div>
      </section>

      <section style={{ padding: '72px 24px 112px' }}>
        <div className="narrow faq">
          <h2 className="serif" style={{ margin: 0, fontSize: 32 }}>Ödeme detayları</h2>
          <div className="dash-list" style={{ marginTop: 12 }}>
            {faq.map(([q, a]) => (
              <details key={q}><summary><span>{q}</span><span aria-hidden="true" style={{ color: 'var(--faint)' }}>+</span></summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
