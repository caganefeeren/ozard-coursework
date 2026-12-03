import { Link } from 'react-router-dom';
import { Footer, Mascot, Nav, Cover } from '../components/Site';
import { courses, statusLabel } from '../data/courses';

const faq = [
  ['Anlatımlar Türkçe mi?', 'Evet. Dersin İngilizce olsa da özetler ve çözümler Türkçe; terimler sınavda göreceğin gibi İngilizce kalır.'],
  ['İçerikleri kim hazırlıyor?', 'Ozard, dersin çıkmış sınavlarından özetleri ve çözümleri hazırlar. O dersi yüksek notla geçmiş öğrenciler her çözümü kontrol eder.'],
  ['Dönem içinde ders değiştirebilir miyim?', 'Evet. Dersi bıraktıysan paketindeki dersi başka bir dersle değiştirebilirsin.'],
  ['Kredi nedir?', 'Çıkmış sınav ya da syllabus yükleyerek, arkadaşını davet ederek ve serini koruyarak kredi kazanırsın. Kredilerle ders açarsın.'],
  ['Devlet üniversitesindeyim, indirim var mı?', 'Var. Kulübünden ya da kampüs elçimizden indirim kodu alabilirsin.'],
];

const week = [['Pzt', 'Türev tekrarı'], ['Sal', 'Türev uygulamaları'], ['Çar', 'İntegral teknikleri'], ['Per', 'İntegral uygulamaları'], ['Cum', 'Karışık sorular'], ['Cmt', 'Final provası'], ['Paz', 'Yanlışların']];

const floatCard: React.CSSProperties = { background: '#fff', borderRadius: 14, padding: 14, boxShadow: '0 12px 32px rgba(8,47,98,0.18)', zIndex: 4 };

export default function Home() {
  const featured = courses.filter((c) => c.status !== 'soon');
  return (
    <>
      <section className="sky" style={{ position: 'relative', overflow: 'hidden', minHeight: 760 }}>
        <Nav tone="sky" />
        <div className="center" style={{ position: 'relative', zIndex: 2, padding: '64px 24px 0' }}>
          <h1 className="h-hero" style={{ color: '#fff' }}>Hocanın sınavına,<br />hocanın sorularıyla</h1>
          <Link to="/kayit" className="btn btn-lg btn-oz" style={{ marginTop: 36 }}>Ücretsiz çalışmaya başla</Link>
        </div>
        <div className="clouds" style={{ position: 'absolute', inset: 'auto 0 0 0', height: 300, zIndex: 1 }} />
        <div style={{ position: 'absolute', zIndex: 2, left: '50%', bottom: -40, transform: 'translateX(-50%)' }}><Mascot size={300} alt="Ozard maskotu kitap okuyor" /></div>

        <div className="float" style={{ zIndex: 3, left: 'calc(50% - 470px)', top: 380, width: 150, height: 190, borderRadius: '8px 14px 14px 8px', background: '#6E5BD8', padding: 16, color: '#fff', transform: 'rotate(-8deg)', boxShadow: '0 18px 40px rgba(8,47,98,0.25)' }}>
          <p style={{ margin: 0, fontWeight: 600 }}>MATH 106</p>
          <p style={{ margin: '4px 0 0', fontSize: 11, opacity: 0.8 }}>Koç · Final</p>
        </div>
        <div className="float" style={{ ...floatCard, left: 'calc(50% - 400px)', top: 520, width: 230 }}>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>∫ x·eˣ dx için u ne olmalı?</p>
          <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
            <span style={{ padding: '8px 10px', borderRadius: 8, background: '#F5F5F5', color: 'var(--subtle)' }}>u = eˣ</span>
            <span style={{ padding: '8px 10px', borderRadius: 8, background: '#E8F7EE', color: '#166534' }}>u = x ✓</span>
          </div>
        </div>
        <div className="float" style={{ ...floatCard, left: 'calc(50% + 190px)', top: 420, width: 250, padding: 16 }}>
          <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Bugünün planı</p>
          <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
            <span style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--faint)' }}><span>Türev uygulamaları</span><span>Bitti</span></span>
            <span style={{ display: 'flex', justifyContent: 'space-between' }}><span>İntegral teknikleri</span><b style={{ color: 'var(--blue)' }}>3 / 5</b></span>
            <span style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--subtle)' }}><span>Final provası</span><span>120 dk</span></span>
          </div>
        </div>
      </section>

      <section style={{ padding: '40px 24px 0' }}>
        <div className="center" style={{ maxWidth: 920, margin: '0 auto', borderBottom: '1px dashed var(--dash)', paddingBottom: 44 }}>
          <p className="eyebrow">Güz 2026 finalleri için</p>
          <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 56, fontFamily: 'var(--serif)', fontSize: 26, color: 'var(--faint)' }}>
            <span>Koç</span><span>Boğaziçi</span><span>İTÜ</span>
          </div>
        </div>
      </section>

      <section style={{ padding: '96px 20px 32px' }}>
        <h2 className="h-2 center">Dersine özel,<br />sınavına özel.</h2>
        <div style={{ maxWidth: 1040, margin: '48px auto 0', display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="feature grain-blue">
            <h3 className="h-3" style={{ color: '#fff' }}>Çıkmış sorular,<br />adım adım çözülmüş</h3>
            <div className="mock">
              <p className="eyebrow" style={{ color: 'var(--subtle)' }}>Koç · MATH 106 · Final tipi soru</p>
              <p style={{ margin: '8px 0 0', fontSize: 19, fontWeight: 500 }}>∫ x·eˣ dx integralini hesaplayın.</p>
              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
                {[['Kısmi integrasyon seç', 'u = x, dv = eˣ dx'], ['Türev ve integrali al', 'du = dx, v = eˣ'], ['Formülü uygula', 'x·eˣ − ∫eˣ dx']].map(([a, b], i) => (
                  <div key={a} style={{ display: 'flex', gap: 12 }}>
                    <span style={{ flex: 'none', width: 22, height: 22, borderRadius: '50%', background: 'var(--blue-soft)', color: 'var(--blue)', fontSize: 12, fontWeight: 600, display: 'grid', placeItems: 'center' }}>{i + 1}</span>
                    <span><span className="muted">{a}</span><br />{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="float" style={{ right: 'calc(50% - 330px)', top: 230, background: '#1E7A4C', color: '#fff', borderRadius: 12, padding: '10px 16px', fontFamily: 'var(--serif)', fontSize: 18, transform: 'rotate(-4deg)' }}>x·eˣ − eˣ + C</div>
          </div>

          <div className="feature lined" style={{ boxShadow: 'inset 0 0 0 1px rgba(30,60,110,0.1), 0 -20px 44px -30px rgba(8,47,98,0.5)' }}>
            <h3 className="h-3">Hocanın konuları,<br />tek sayfada</h3>
            <div className="mock" style={{ width: 'min(440px, 86%)' }}>
              <p className="serif" style={{ margin: 0, fontSize: 22 }}>İntegral teknikleri, tek sayfada</p>
              <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--blue)' }}>6 dk okuma · finallerde en sık çıkan 4 tip</p>
              <ol style={{ margin: '16px 0 0', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, lineHeight: 1.5, color: 'var(--text)' }}>
                <li>İçte türevi duran bir ifade varsa değişken değiştir.</li>
                <li>İki fonksiyonun çarpımı varsa kısmi integrasyon: türevi sadeleşen u olur.</li>
                <li>Payda çarpanlarına ayrılıyorsa kısmi kesirlere böl.</li>
              </ol>
            </div>
          </div>

          <div className="feature grain-purple">
            <h3 className="h-3" style={{ color: '#fff' }}>Adım adım çöz,<br />anında geri bildirim al</h3>
            <div className="mock" style={{ width: 'min(460px, 88%)' }}>
              <p className="eyebrow" style={{ color: 'var(--subtle)' }}>Adım 2 · u’yu seç</p>
              <p className="serif" style={{ margin: '8px 0 14px', fontSize: 22 }}>Hangisi u olmalı?</p>
              <div style={{ display: 'grid', gap: 10 }}>
                <span className="option right" style={{ display: 'block' }}>u = x</span>
                <span className="option" style={{ display: 'block' }}>u = eˣ</span>
              </div>
            </div>
            <div className="float" style={{ right: 'calc(50% - 360px)', top: 250, display: 'flex', gap: 8, alignItems: 'center', background: '#fff', borderRadius: 999, padding: '9px 14px', fontSize: 13, boxShadow: '0 10px 24px rgba(30,20,90,0.25)' }}>+10 XP · 5 günlük seri</div>
          </div>

          <div className="feature navy">
            <h3 className="h-3" style={{ color: '#fff' }}>Sınav gününe göre<br />kurulan plan</h3>
            <div style={{ position: 'absolute', left: '50%', bottom: 56, transform: 'translateX(-50%)', width: 'min(820px, 92%)', display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 8, textAlign: 'left' }}>
              {week.map(([d, topic], i) => (
                <div key={d} style={{ display: 'flex', flexDirection: 'column', minHeight: 96, padding: 12, borderRadius: 14, background: i === 2 ? '#fff' : 'rgba(255,255,255,0.1)', color: i === 2 ? 'var(--ink)' : i < 2 ? 'rgba(255,255,255,0.45)' : '#fff', textDecoration: i < 2 ? 'line-through' : 'none' }}>
                  <span style={{ fontSize: 11, opacity: 0.7 }}>{d}</span>
                  <span style={{ fontSize: 13, lineHeight: 1.3, marginTop: 6 }}>{topic}</span>
                </div>
              ))}
            </div>
            <p style={{ position: 'absolute', left: 0, right: 0, bottom: 20, margin: 0, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Bir günü kaçırırsan plan kendini yeniden kurar.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '96px 0 140px', overflow: 'hidden' }}>
        <h2 className="h-2 center" style={{ padding: '0 20px' }}>Her dersin<br />kendi defteri.</h2>
        <p className="center muted" style={{ marginTop: 14, fontSize: 14 }}>İlk final paketleri, Ocak finallerinden önce.</p>
        <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center', gap: 22, overflowX: 'auto', padding: '10px 24px 24px' }}>
          {featured.map((c, i) => (
            <div key={c.id} style={{ flex: 'none' }}>
              <Cover code={c.code} name={c.uni === 'koc' ? 'Koç' : c.uni === 'bogazici' ? 'Boğaziçi' : 'İTÜ'} status={statusLabel[c.status]} color={c.color} to={c.status === 'ready' ? `/ders/${c.id}` : '/dersler'} rotate={[-3, 2, -1, 3, -2, 2][i % 6]} />
            </div>
          ))}
        </div>
      </section>

      <section className="grain-blue center" style={{ padding: '96px 20px 0', overflow: 'hidden' }}>
        <h2 className="h-2" style={{ color: '#fff' }}>Kaç dersin varsa,<br />o kadar öde.</h2>
        <p style={{ margin: '14px auto 0', maxWidth: 480, fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.88)' }}>Tek bir sınav ₺799. Dönemlik Premium ₺1.499’dan başlar. Kredilerle de ders açabilirsin.</p>
        <Link to="/fiyatlar" className="btn btn-lg btn-oz" style={{ marginTop: 28 }}>Planları gör</Link>
        <Link to="/yol/koc-math106" aria-label="Uygulamayı gör" style={{ display: 'block', maxWidth: 980, margin: '56px auto 0', height: 340, background: '#fff', borderRadius: '22px 22px 0 0', boxShadow: '0 -10px 40px rgba(8,47,98,0.25)', overflow: 'hidden', textDecoration: 'none' }}>
          <div style={{ display: 'flex', height: '100%' }}>
            <div style={{ width: 210, flex: 'none', background: 'linear-gradient(#E3EEFB, #F1F6FD)', padding: 18, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
              <span className="logo" style={{ fontSize: 20, marginBottom: 10 }}>Ozard</span>
              <span style={{ padding: '7px 10px', background: '#fff', borderRadius: 8, fontWeight: 600 }}>Sınavlarım</span>
              <span style={{ padding: '7px 10px', color: 'var(--text)' }}>Sohbet</span>
              <span style={{ padding: '7px 10px', color: 'var(--text)' }}>Kütüphane</span>
              <span style={{ padding: '7px 10px', color: 'var(--text)' }}>Tekrar</span>
            </div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 34 }}>
              <Mascot size={92} />
              <p className="serif" style={{ margin: '14px 0 0', fontSize: 28 }}>Bugün integral günü.</p>
              <div className="chip-row" style={{ marginTop: 18, fontSize: 13 }}>
                {['Planıma devam et', 'Çıkmış soru çöz', 'Prova sınavı'].map((x) => <span key={x} style={{ padding: '9px 14px', borderRadius: 999, boxShadow: 'inset 0 0 0 1px var(--line)' }}>{x}</span>)}
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section id="sss" className="section">
        <h2 className="h-2 center" style={{ fontSize: 'clamp(32px,4vw,44px)' }}>Merak edilenler</h2>
        <div className="narrow faq dash-list" style={{ marginTop: 36 }}>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary><span>{q}</span><span aria-hidden="true" style={{ color: 'var(--faint)' }}>+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
