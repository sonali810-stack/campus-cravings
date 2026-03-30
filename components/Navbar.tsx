'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { useTheme } from '@/components/ThemeProvider';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);
  const [user, setUser]           = useState<User | null>(null);
  const pathname = usePathname();
  const router   = useRouter();
  const { theme, toggle } = useTheme();

  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return unsub;
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/');
  };

  const links = [
    { href: '/',        label: 'Home'     },
    { href: '/menu',    label: 'Menu'     },
    { href: '/gallery', label: 'Gallery'  },
    { href: '/about',   label: 'About Us' },
    { href: '/contact', label: 'Contact'  },
  ];

  const navBg = scrolled
    ? isDark ? 'rgba(10,10,10,0.92)' : 'rgba(244,244,245,0.92)'
    : isDark ? 'rgba(10,10,10,0.7)'  : 'rgba(244,244,245,0.7)';

  const borderColor = scrolled
    ? isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'
    : 'transparent';

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
      height: 64, display: 'flex', alignItems: 'center',
      backgroundColor: navBg,
      backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
      borderBottom: `1px solid ${borderColor}`,
      transition: 'background-color 0.3s ease, border-color 0.3s ease',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div className="fire-bg" style={{ width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
              🍽️
            </div>
            <span className="gradient-text" style={{ fontFamily: 'Sora, Inter, sans-serif', fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
              Campus Cravings
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: 4 }}>
            {links.map(link => (
              <Link key={link.href} href={link.href}
                style={{
                  padding: '6px 14px', borderRadius: 9999, fontSize: '0.875rem', fontWeight: 500,
                  textDecoration: 'none', transition: 'all 0.2s',
                  backgroundColor: pathname === link.href ? '#f97316' : 'transparent',
                  color: pathname === link.href ? '#fff' : isDark ? '#d1d5db' : '#374151',
                }}
                onMouseEnter={e => {
                  if (pathname !== link.href) {
                    (e.target as HTMLElement).style.backgroundColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
                    (e.target as HTMLElement).style.color = isDark ? '#fff' : '#111';
                  }
                }}
                onMouseLeave={e => {
                  if (pathname !== link.href) {
                    (e.target as HTMLElement).style.backgroundColor = 'transparent';
                    (e.target as HTMLElement).style.color = isDark ? '#d1d5db' : '#374151';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side — theme toggle + auth */}
          <div className="hidden md:flex" style={{ alignItems: 'center', gap: 10 }}>

            {/* 🌙 / ☀️ Theme toggle */}
            <button
              onClick={toggle}
              className="theme-toggle"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                width: 40, height: 40, borderRadius: '50%', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                transition: 'background 0.2s ease',
              }}
            >
              {isDark ? '☀️' : '🌙'}
            </button>

            {/* Auth */}
            {user ? (
              <>
                <span style={{ fontSize: '0.875rem', color: isDark ? '#9ca3af' : '#6b7280' }}>
                  {user.displayName || user.email?.split('@')[0]}
                </span>
                <button onClick={handleLogout}
                  style={{
                    padding: '6px 16px', borderRadius: 9999, fontSize: '0.875rem', fontWeight: 500,
                    border: '1px solid #f97316', color: '#fb923c', background: 'transparent', cursor: 'pointer', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#f97316'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = '#fb923c'; }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" style={{ fontSize: '0.875rem', fontWeight: 500, color: isDark ? '#d1d5db' : '#374151', textDecoration: 'none', padding: '6px 14px' }}>
                  Sign In
                </Link>
                <Link href="/signup" className="btn-primary" style={{ fontSize: '0.875rem', padding: '8px 20px' }}>
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile right — theme toggle + hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="md:hidden">
            <button onClick={toggle} className="theme-toggle"
              style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }}>
              {isDark ? '☀️' : '🌙'}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'flex', flexDirection: 'column', gap: 5 }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  display: 'block', width: 22, height: 2, borderRadius: 2,
                  background: isDark ? '#fff' : '#18181b',
                  transition: 'all 0.3s',
                  transform: i === 0 && menuOpen ? 'rotate(45deg) translate(5px,5px)' : i === 2 && menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: 64, left: 0, right: 0,
          backgroundColor: isDark ? 'rgba(10,10,10,0.97)' : 'rgba(244,244,245,0.97)',
          backdropFilter: 'blur(14px)',
          borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
          padding: '12px 16px 20px',
        }}>
          {links.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
              style={{
                display: 'block', padding: '12px 16px', borderRadius: 12, marginBottom: 4,
                fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none',
                color: pathname === link.href ? '#fff' : isDark ? '#d1d5db' : '#374151',
                backgroundColor: pathname === link.href ? '#f97316' : 'transparent',
              }}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <button onClick={() => { handleLogout(); setMenuOpen(false); }}
              style={{ width: '100%', marginTop: 8, padding: 12, borderRadius: 12, border: '1px solid #f97316', color: '#fb923c', background: 'transparent', cursor: 'pointer', fontWeight: 500 }}>
              Logout
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <Link href="/login" onClick={() => setMenuOpen(false)}
                style={{ flex: 1, textAlign: 'center', padding: 10, borderRadius: 12, border: `1px solid ${isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)'}`, color: isDark ? '#d1d5db' : '#374151', textDecoration: 'none', fontSize: '0.875rem' }}>
                Sign In
              </Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)}
                style={{ flex: 1, textAlign: 'center', padding: 10, borderRadius: 12, backgroundColor: '#f97316', color: '#fff', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600 }}>
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
