import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { Home as HomeIcon, Compass, ShoppingBag, User } from 'lucide-react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Dashboard from './pages/Dashboard/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import SmoothScroll from './components/SmoothScroll';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const NAV_ITEMS = [
  { label: 'Home',    path: '/',        icon: HomeIcon },
  { label: 'About',   path: '/about',   icon: Compass },
  { label: 'Cart',    path: '/checkout', icon: ShoppingBag },
  { label: 'Profile', path: '/login',   icon: User },
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp  = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

function Footer() {
  return (
    <footer style={{ padding: 'clamp(3rem, 6vw, 5rem) 0 2.5rem', background: 'var(--surface)', borderTop: '1px solid var(--outline)' }}>
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '3rem' }}
        >
          <motion.div variants={fadeUp} style={{ gridColumn: '1 / -1', maxWidth: '380px', marginBottom: '1rem' }}>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.75rem' }}>
              Smart briquettes.
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              Your trusted platform to buy and sell sustainable, high-quality briquettes online.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="overline">Platform</div>
            <Link to="/" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Marketplace</Link>
            <Link to="/register" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Become a Seller</Link>
          </motion.div>

          <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="overline">Company</div>
            <Link to="/about" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Our Story</Link>
            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Contact</a>
          </motion.div>

          <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="overline">Legal</div>
            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Terms</a>
            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Privacy</a>
            <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Refunds</a>
          </motion.div>
        </motion.div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '1.5rem', borderTop: '1px solid var(--outline)', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <div>© 2026 Smart Briquettes. All Rights Reserved.</div>
          <div style={{ display: 'flex', gap: '1.2rem' }}>
            {['Instagram', 'Twitter', 'LinkedIn'].map(s => (
              <a key={s} href="#" style={{ color: 'inherit', textDecoration: 'none' }}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(({ label, path, icon: Icon }) => {
        const active = pathname === path;
        return (
          <Link key={path} to={path} className={`bottom-nav-item${active ? ' active' : ''}`}>
            <div className="bottom-nav-pill">
              <Icon size={22} />
            </div>
            <span className="bottom-nav-label">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function App() {
  const { pathname } = useLocation();
  const hideNavbar = ['/checkout', '/login', '/register'].includes(pathname) || pathname.startsWith('/dashboard');
  const hideFooter = hideNavbar || pathname === '/';

  return (
    <AuthProvider>
      <CartProvider>
        <SmoothScroll>
          <ScrollToTop />
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            {!hideNavbar && <Navbar />}

            <div style={{ flex: 1 }}>
              <Routes>
                <Route path="/"          element={<Home />} />
                <Route path="/about"     element={<About />} />
                <Route path="/checkout"  element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                <Route path="/login"     element={<Login />} />
                <Route path="/register"  element={<Register />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              </Routes>
            </div>

            {!hideFooter && <Footer />}
            {!hideNavbar && <BottomNav />}
          </div>
        </SmoothScroll>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
