import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mascot, SitePage } from '../components/Site';
import { universities } from '../data/courses';

export default function Contribute() {
  const [mode, setMode] = useState<'suggest' | 'upload'>('suggest');
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ uni: universities[0].name, code: '', exam: 'Final', email: '', kind: 'Çıkmış sınav' });
  const upload = mode === 'upload';
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });

  // No backend yet: hand the request to the user's mail app, addressed to Ozard's real inbox.
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = upload ? `Ozard Sınav yükleme: ${form.code} (${form.kind})` : `Ozard Sınav ders isteği: ${form.code}`;
    const body = [`Üniversite: ${form.uni}`, `Ders: ${form.code}`, `Sınav: ${form.exam}`, upload ? `Tür: ${form.kind}` : '', `E-posta: ${form.email}`, upload ? '\nDosyaları bu e-postaya ekliyorum.' : ''].filter(Boolean).join('\n');
    window.location.href = `mailto:help@ozard.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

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
                <p className="serif" style={{ margin: '10px 0 0', fontSize: 26 }}>E-postan hazır.</p>
                <p className="muted" style={{ fontSize: 14, lineHeight: 1.6 }}>
                  {upload ? 'E-posta uygulamanda açılan taslağa dosyaları ekleyip gönder. Onaylanınca kredin tanımlanır: sınav başına 5, syllabus için 2.' : 'E-posta uygulamanda açılan taslağı gönder. Ders açılınca sana yazarız.'} Taslak açılmadıysa help@ozard.ai adresine yazabilirsin.
                </p>
                <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                  <button className="btn btn-oz" onClick={() => setSent(false)}>Bir tane daha</button>
                  <Link to="/kredi" className="btn btn-dark">Kredilerim</Link>
                </div>
              </div>
            ) : (
              <form style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left' }} onSubmit={submit}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Üniversite
                  <select className="input" value={form.uni} onChange={set('uni')}>{universities.map((u) => <option key={u.id}>{u.name}</option>)}<option>Başka bir üniversite</option></select>
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 12 }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Ders kodu<input className="input" placeholder="MATH 102" required value={form.code} onChange={set('code')} /></label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Sınav<select className="input" value={form.exam} onChange={set('exam')}><option>Final</option><option>Midterm I</option><option>Midterm II</option><option>Hepsi</option></select></label>
                </div>
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>E-posta<input className="input" type="email" placeholder="ad@ku.edu.tr" required value={form.email} onChange={set('email')} /></label>
                {upload && (
                  <>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, color: 'var(--muted)' }}>Ne yüklüyorsun?
                      <select className="input" value={form.kind} onChange={set('kind')}><option value="Çıkmış sınav">Çıkmış sınav · +5 kredi</option><option value="Syllabus">Syllabus · +2 kredi</option></select>
                    </label>
                    <p style={{ margin: 0, borderRadius: 16, padding: 16, background: '#F7FAFE', border: '1.5px dashed #C9D9EE', fontSize: 14, lineHeight: 1.55, color: 'var(--muted)' }}>Gönder’e basınca e-posta uygulaman açılır; PDF ya da fotoğrafları oraya eklersin.</p>
                    <p style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: 'var(--faint)' }}>Sadece paylaşma hakkın olan dosyaları yükle. Kâğıtlardaki ad ve öğrenci numarası gibi bilgileri sil.</p>
                  </>
                )}
                <button className="btn btn-chunk-dark chunk" type="submit" style={{ marginTop: 4 }}>{upload ? 'E-postayla gönder' : 'Öner'}</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section id="elci" style={{ padding: '96px 20px 112px' }}>
        <div className="grain-navy center" style={{ maxWidth: 1040, margin: '0 auto', borderRadius: 28, padding: '56px 32px', color: '#fff' }}>
          <h2 className="h-2">Kampüsünde Ozard’ı<br />sen başlat.</h2>
          <p style={{ margin: '16px auto 0', maxWidth: 520, fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.75)' }}>Kulüplerle çalış, bölümünün çıkmış sınavlarını topla, arkadaşlarına indirim kodu dağıt. Koç, Boğaziçi ve İTÜ’de başlıyoruz.</p>
          <div style={{ margin: '28px auto 0', maxWidth: 720, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, textAlign: 'left' }}>
            {[['Ne yaparsın', 'Bölüm kulüpleriyle tanıtım, çıkmış sınav toplama, ilk kullanıcıları getirme.'], ['Kimleri arıyoruz', 'Koç, Boğaziçi ve İTÜ’de kampüste tanınan, çalışmayı seven öğrenciler.'], ['Karşılığı', 'Ücret ve koşulları başvurudan sonra birebir konuşuyoruz.']].map(([k, v]) => (
              <div key={k} style={{ borderRadius: 14, padding: 14, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.15)' }}>
                <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{k}</p>
                <p style={{ margin: '4px 0 0', fontSize: 15, lineHeight: 1.5 }}>{v}</p>
              </div>
            ))}
          </div>
          <a href={`mailto:help@ozard.ai?subject=${encodeURIComponent('Kampüs elçiliği başvurusu')}&body=${encodeURIComponent('Ad soyad:\nÜniversite ve bölüm:\nDahil olduğun kulüpler:\nNeden sen:')}`} className="btn btn-lg btn-oz" style={{ marginTop: 30 }}>Elçi olmak için başvur</a>
        </div>
      </section>
    </SitePage>
  );
}
