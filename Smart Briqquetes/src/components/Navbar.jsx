import { Link, useLocation } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { name: 'Marketplace', path: '/' },
  { name: 'Our Story',   path: '/about' },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [lang, setLang] = useState('EN');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  /* Close on route change */
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <nav
        className={`top-navbar-desktop${scrolled ? ' scrolled' : ''}`}
        style={{
          background: scrolled
            ? 'rgba(250,247,242,0.92)'
            : 'rgba(250,247,242,0.75)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
            <div style={{
              width: '34px', height: '34px',
              background: 'var(--primary)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700 }}>S</span>
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.01em' }}>
              Smart briquettes
            </span>
          </Link>

          {/* Desktop links */}
          <div className="desktop-only" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {NAV_LINKS.map(item => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    textDecoration: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    color: active ? 'var(--primary)' : 'var(--text-secondary)',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    transition: 'color 0.2s',
                    position: 'relative',
                    paddingBottom: '2px',
                    borderBottom: active ? '2px solid var(--primary)' : '2px solid transparent',
                  }}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop right actions */}
          <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <button
              onClick={() => setLang(l => l === 'EN' ? 'HI' : 'EN')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-secondary)' }}
            >
              <Globe size={16} /> {lang}
            </button>

            {user ? (
              <Link to="/dashboard" className="btn-primary" style={{ height: '38px', padding: '0 20px', fontSize: '0.85rem' }}>
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" style={{ color: 'var(--text-secondary)', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>
                  Login
                </Link>
                <Link to="/register" className="btn-primary" style={{ height: '38px', padding: '0 20px', fontSize: '0.85rem' }}>
                  Join Us
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="mobile-only"
            onClick={() => setOpen(o => !o)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', display: 'flex', alignItems: 'center', padding: '4px' }}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <div style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg)',
        zIndex: 98,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '2.5rem',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'all' : 'none',
        transition: 'opacity 0.3s ease',
      }}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'center' }}>
          {NAV_LINKS.map(item => {
            const active = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  textDecoration: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2.2rem',
                  fontWeight: 700,
                  color: active ? 'var(--primary)' : 'var(--text)',
                  transition: 'color 0.2s',
                }}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem' }}>
          <button
            onClick={() => setLang(l => l === 'EN' ? 'HI' : 'EN')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}
          >
            <Globe size={18} /> {lang}
          </button>

          {user ? (
            <Link to="/dashboard" className="btn-primary" style={{ padding: '0 40px', height: '52px', fontSize: '1rem' }}>
              Dashboard
            </Link>
          ) : (
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <Link to="/login" className="btn-secondary" style={{ height: '52px', padding: '0 28px' }}>Login</Link>
              <Link to="/register" className="btn-primary" style={{ height: '52px', padding: '0 28px' }}>Join Us</Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
