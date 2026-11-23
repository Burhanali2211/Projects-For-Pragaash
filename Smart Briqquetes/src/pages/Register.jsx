import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Sprout } from 'lucide-react';

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } };

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password, role || 'CUSTOMER');
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>

      {/* Left panel — branding */}
      <div
        className="desktop-only"
        style={{
          flex: '0 0 42%',
          background: 'var(--secondary)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '3rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <img
          src="/students-press-workshop.jpeg"
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2 }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
            <div style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700 }}>S</span>
            </div>
            <span style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 700 }}>Smart briquettes</span>
          </Link>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Sprout size={32} color="rgba(255,255,255,0.6)" style={{ marginBottom: '1rem' }} />
          <h2 style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginBottom: '0.75rem', lineHeight: 1.2 }}>
            Grow your business<br /><em>sustainably.</em>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>
            Whether you're a buyer or a producer, our platform connects you to a greener future.
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(2rem, 5vw, 3rem) clamp(1.25rem, 5vw, 3rem)',
        background: 'var(--bg)',
      }}>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fade}
          style={{ width: '100%', maxWidth: '420px' }}
        >
          {/* Mobile logo */}
          <div className="mobile-only" style={{ marginBottom: '2rem' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
              <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>S</span>
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>Smart briquettes</span>
            </Link>
          </div>

          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.3rem)', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text)' }}>
            Create account
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Join Smart Briquettes today — it's free.
          </p>

          {error && (
            <div style={{
              background: 'var(--error-container)',
              color: 'var(--error)',
              padding: '0.9rem 1rem',
              borderRadius: 'var(--radius-md)',
              marginBottom: '1.5rem',
              fontSize: '0.9rem',
              fontWeight: 500,
              border: '1px solid rgba(179,38,30,0.15)',
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Full name</label>
              <input
                type="text"
                required
                placeholder="Riya Sharma"
                value={name}
                onChange={e => setName(e.target.value)}
                className="input"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Email address</label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="input"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>Password</label>
              <input
                type="password"
                required
                placeholder="Min. 8 characters"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="input"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>I am a…</label>
              <select
                value={role}
                onChange={e => setRole(e.target.value)}
                required
                className="input"
                style={{ height: '52px' }}
              >
                <option value="" disabled>Select your role</option>
                <option value="CUSTOMER">Customer — I want to buy briquettes</option>
                <option value="SELLER">Seller — I want to sell briquettes</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: '100%', height: '52px', fontSize: '1rem', marginTop: '0.5rem', opacity: loading ? 0.75 : 1 }}
            >
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.75rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
