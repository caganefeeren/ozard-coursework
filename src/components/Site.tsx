import { useProgress } from '../state/progress';
import { Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import mascotUrl from '../assets/mascot.svg';

export function Mascot({ size = 120, alt = '' }: { size?: number; alt?: string }) {
  return <img src={mascotUrl} alt={alt} width={size} style={{ width: size, height: 'auto', flex: 'none' }} />;
}

export function Nav({ tone = 'light' }: { tone?: 'light' | 'sky' }) {
  const sky = tone === 'sky';
  return (
    <nav className={`nav ${sky ? 'nav-sky' : 'nav-light'}`}>
      <div className="nav-inner">
        <Link to="/" className="logo">Ozard</Link>
        <div className="nav-links">
          <NavLink to="/dersler">Dersler</NavLink>
          <NavLink to="/fiyatlar">Fiyatlar</NavLink>
          <NavLink to="/katki">Ders öner</NavLink>
        </div>
        <div className="nav-actions">
          <NavCta />
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div style={{ flex: '1 1 240px' }}>
          <p className="logo" style={{ margin: 0 }}>Ozard</p>
          <p className="muted" style={{ margin: '10px 0 0', maxWidth: 260, fontSize: 14, lineHeight: 1.6 }}>Dersine ve sınavına özel çalışma arkadaşın.</p>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <p className="eyebrow">Ürün</p>
            <Link to="/dersler">Dersler</Link>
            <Link to="/fiyatlar">Fiyatlar</Link>
            <Link to="/yol/koc-math106">Uygulama</Link>
          </div>
          <div className="footer-col">
            <p className="eyebrow">Topluluk</p>
            <Link to="/katki">Ders öner</Link>
            <Link to="/kredi">Krediler</Link>
            <Link to="/katki#elci">Kampüs elçisi</Link>
          </div>
          <div className="footer-col">
            <p className="eyebrow">Yasal</p>
            <a href="https://ozard.ai/privacy" target="_blank" rel="noreferrer">Gizlilik</a>
            <a href="https://ozard.ai/terms" target="_blank" rel="noreferrer">Koşullar</a>
            <a href="https://ozard.ai/kvkk" target="_blank" rel="noreferrer">KVKK</a>
          </div>
        </div>
      </div>
      <p style={{ maxWidth: 1180, margin: '40px auto 0', fontSize: 13, color: 'var(--faint)' }}>© 2026 Ozard. Tüm hakları saklıdır.</p>
    </footer>
  );
}

export function SitePage({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'sky' }) {
  return (
    <>
      {tone === 'light' && <Nav />}
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function Cover({ code, name, status, color, soon, to, rotate = 0 }: { code: string; name: string; status: string; color: string; soon?: boolean; to: string; rotate?: number }) {
  return (
    <Link to={to} className={`cover${soon ? ' soon' : ''}`} style={{ background: color, transform: `rotate(${rotate}deg)` }}>
      <b>{code}</b>
      <small>{name}</small>
      <span className="status">{status}</span>
    </Link>
  );
}

/** No accounts yet: returning users (setup saved on this device) go straight to their path. */
function NavCta() {
  const { progress } = useProgress();
  return progress.uni
    ? <Link to={progress.courses.includes('koc-math106') || !progress.courses[0] ? '/yol/koc-math106' : `/ders/${progress.courses[0]}`} className="btn btn-oz">Kaldığın yer</Link>
    : <Link to="/kayit" className="btn btn-oz">Başla</Link>;
}
