import { Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useProgress } from '../state/progress';

export const FlameIcon = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="#F5A524"><path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9z" /></svg>
);
export const BoltIcon = ({ size = 17 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="#7C6CF0"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
);
export const CoinIcon = ({ size = 17, ring = '#4E9BF0', mark = '#FFFFFF' }: { size?: number; ring?: string; mark?: string }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill={ring} /><path d="M12 7v10M9 9.5h4.5a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H15" stroke={mark} strokeWidth="1.6" fill="none" /></svg>
);

export function Stats() {
  const { progress, streak } = useProgress();
  return (
    <div className="stats">
      <span title="Günlük seri" style={{ color: 'var(--orange)' }}><FlameIcon />{streak}</span>
      <span title="XP" style={{ color: 'var(--purple)' }}><BoltIcon />{progress.xp.toLocaleString('tr-TR')}</span>
      <Link to="/kredi" title="Kredi" style={{ color: 'var(--blue)' }}><CoinIcon />{progress.credits}</Link>
    </div>
  );
}

/** Logged-in app layout: top bar on all sizes, bottom tab bar on phones (as a native app would have). */
export function AppShell({ title, back, children }: { title?: ReactNode; back?: { to: string; label: string }; children: ReactNode }) {
  const { progress } = useProgress();
  return (
    <div className="app">
      <header className="appbar">
        <div className="appbar-inner">
          {back ? (
            <Link to={back.to} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, textDecoration: 'none', color: 'var(--muted)' }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 6l-6 6 6 6" /></svg>
              {back.label}
            </Link>
          ) : (
            <Link to="/" className={`logo${title ? ' hide-sm' : ''}`} style={{ fontSize: 24 }}>Ozard</Link>
          )}
          {title && <span className={back ? 'hide-sm' : ''} style={{ minWidth: 0 }}>{title}</span>}
          <Stats />
        </div>
      </header>
      <div style={{ flex: 1 }}>{children}</div>
      <nav className="tabbar" aria-label="Uygulama">
        <NavLink to="/yol/koc-math106"><TabIcon d="M4 20c4-1 4-6 8-7s4-6 8-7" />Yol</NavLink>
        <NavLink to="/dersler" end><TabIcon d="M5 4h4v16H5zM11 4h4v16h-4zM17 5l3-1 2 15-3 1z" />Dersler</NavLink>
        <NavLink to="/tekrar" style={{ position: 'relative' }}><TabIcon d="M4 7h12v13H4zM8 4h12v13" />Tekrar{progress.missed.length > 0 && <span style={{ position: 'absolute', top: 2, right: '28%', minWidth: 16, height: 16, borderRadius: 99, background: 'var(--red)', color: '#fff', fontSize: 10, fontWeight: 700, display: 'grid', placeItems: 'center' }}>{progress.missed.length}</span>}</NavLink>
        <NavLink to="/kredi"><TabIcon d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10M9 9.5h4.5a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3H15" />Kredi</NavLink>
      </nav>
    </div>
  );
}

const TabIcon = ({ d }: { d: string }) => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
