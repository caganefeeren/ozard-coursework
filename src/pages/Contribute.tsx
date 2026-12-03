import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mascot, SitePage } from '../components/Site';
import { universities } from '../data/courses';

export default function Contribute() {
  const [mode, setMode] = useState<'suggest' | 'upload'>('suggest');
  const [sent, setSent] = useState(false);
  const upload = mode === 'upload';

  return (
    <SitePage>
      <section className="center" style={{ padding: '80px 24px 0' }}>
        <h1 className="h-1">Dersin yoksa,<br />birlikte açalım.</h1>
        <p className="lead" style={{ maxWidth: 520, margin: '18px auto 0' }}>Paketleri öğrencilerin istediği derslere göre açıyoruz. Çıkmış sınav ya da syllabus yükleyene kredi veriyoruz; kredilerle istediğin dersi açarsın.</p>
      </section>

      <section style={{ padding: '48px 20px 0' }}>
        <div className="lined" style={{ maxWidth: 720, margin: '0 auto', borderRadius: 28, padding: '40px 20px 48px', boxShadow: 'inset 0 0 0 1px rgba(30,60,110,0.1)' }}>
          <div style={{ maxWidth: 520, margin: '0 auto', background: '#fff', borderRadius: 22, padding: 26, boxShadow: '0 20px 50px rgba(8,47,98,0.12)' }}>
            <div className="seg" role="tablist" aria-label="Katkı türü" style={{ display: 'flex', width: '100%' }}>
              <button role="tab" style={{ flex: 1 }} aria-pressed={!upload} aria-selected={!upload} onClick={() => { setMode('suggest'); setSent(false); }}>Ders öner</button>
              <button role="tab" style={{ flex: 1 }} aria-pressed={upload} aria-selected={upload} onClick={() => { setMode('upload'); setSent(false); }}>Yükle, kredi kazan</button>
            </div>

            {sent ? (
              <div className="center" style={{ marginTop: 24 }}>
                <Mascot size={72} />
                <p className="serif" style={{ margin: '10px 0 0', fontSize: 26 }}>Teşekkürler, aldık.</p>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.6 }}>
                  {upload ? 'Dosyalarına bakacağız. Onaylanınca kredilerin hesabına geçecek: sınav başına 5, syllabus için 2.' : 'Bu ders için istekleri topluyoruz. Açılınca ilk sen öğreneceksin.'}
                </p>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <button className="btn btn-oz" onClick={() => setSent(false)}>Bir tane daha</button>
                  <Link to="/kredi" className="btn btn-dark">Kredilerim</Link>
                </div>
              </div>
            ) : (
              <form style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left' }} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Üniversite
                  <select className="input">{universities.map((u) => <option key={u.id}>{u.name}</option>)}<option>Başka bir üniversite</option></select>
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 12 }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Ders kodu<input className="input" placeholder="MATH 102" required /></label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Sınav<select className="input"><option>Final</option><option>Midterm I</option><option>Midterm II</option><option>Hepsi</option></select></label>
                </div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>E-posta<input className="input" type="email" placeholder="ad@ku.edu.tr" required /></label>
                {upload && (
                  <>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Ne yüklüyorsun?
                      <select className="input"><option>Çıkmış sınav · +5 kredi</option><option>Cevap anahtarı · +3 kredi</option><option>Syllabus · +2 kredi</option></select>
                    </label>
                    <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center', border: '1.5px dashed #C9D9EE', borderRadius: 16, padding: 24, background: '#F7FAFE', cursor: 'pointer' }}>
                      <span style={{ fontSize: 15, fontWeight: 500 }}>Dosyaları seç</span>
                      <span style={{ fontSize: 12, color: 'var(--faint)' }}>PDF, fotoğraf ya da Word</span>
                      <input type="file" multiple accept=".pdf,.doc,.docx,image/*" className="sr-only" />
                    </label>
                    <p style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: 'var(--faint)' }}>Sadece paylaşma hakkın olan dosyaları yükle. Kâğıtlardaki ad ve öğrenci numarası gibi bilgileri sil.</p>
                  </>
                )}
                <button className="btn btn-chunk-dark chunk" type="submit" style={{ marginTop: 4 }}>{upload ? 'Yükle' : 'Öner'}</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section id="elci" style={{ padding: '96px 20px 112px' }}>
        <div className="grain-navy center" style={{ maxWidth: 1040, margin: '0 auto', borderRadius: 28, padding: '56px 32px', color: '#fff' }}>
          <h2 className="h-2">Kampüsünde Ozard’ı<br />sen başlat.</h2>
          <p style={{ margin: '16px auto 0', maxWidth: 520, fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.75)' }}>Kulüplerle çalış, bölümünün çıkmış sınavlarını topla, arkadaşlarına indirim kodu dağıt. Koç, Boğaziçi ve İTÜ’de başlıyoruz.</p>
          <div style={{ margin: '28px auto 0', maxWidth: 720, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10, textAlign: 'left' }}>
            {[['Aylık ücret', '[ÜCRET]'], ['Davet primi', '[PRİM]'], ['Kulüp desteği', '[KREDİ]'], ['Ozard', '[KOŞUL]']].map(([k, v]) => (
              <div key={k} style={{ borderRadius: 14, padding: 14, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.15)' }}>
                <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{k}</p>
                <p style={{ margin: '4px 0 0', fontSize: 15 }}>{v}</p>
              </div>
            ))}
          </div>
          <Link to="/kayit" className="btn btn-lg btn-oz" style={{ marginTop: 30 }}>Elçi olmak için başvur</Link>
        </div>
      </section>
    </SitePage>
  );
}
