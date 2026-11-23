import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight, Leaf, Shield, TrendingUp, Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from 'axios';

const MOCK_PRODUCTS = [
  { id: 1, title: 'Premium Wood Briquettes', category: 'Wood Briquettes', price: 450, imageUrl: '/sawmill-workshop-1.jpeg' },
  { id: 2, title: 'Charcoal Briquettes', category: 'Charcoal Briquettes', price: 380, imageUrl: '/press-machine-1.jpeg' },
  { id: 3, title: 'Biomass Blend', category: 'Biomass Briquettes', price: 320, imageUrl: '/biomass-mixing-1.jpeg' },
  { id: 4, title: 'Sawdust Briquettes', category: 'Sawdust Briquettes', price: 290, imageUrl: '/sawdust-collection.jpeg' },
  { id: 5, title: 'Eco Fire Logs', category: 'Wood Briquettes', price: 520, imageUrl: '/electric-press-operation.jpeg' },
  { id: 6, title: 'Agricultural Waste Bricks', category: 'Biomass Briquettes', price: 260, imageUrl: '/worker-bagging.jpeg' },
];

const CHIPS = ['All', 'Wood Briquettes', 'Charcoal Briquettes', 'Sawdust Briquettes', 'Biomass Briquettes'];

const STATS = [
  { icon: <Users size={22} />, value: '1,200+', label: 'Producers' },
  { icon: <Leaf size={22} />, value: '85%', label: 'Less Emissions' },
  { icon: <TrendingUp size={22} />, value: '3×', label: 'Better Returns' },
  { icon: <Shield size={22} />, value: '100%', label: 'Verified Sellers' },
];

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const Home = () => {
  const [activeChip, setActiveChip] = useState('All');
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/products')
      .then(res => setProducts(res.data?.length ? res.data : MOCK_PRODUCTS))
      .catch(() => setProducts(MOCK_PRODUCTS));
  }, []);

  const displayed = activeChip === 'All' ? products : products.filter(p => p.category === activeChip);

  return (
    <main style={{ paddingTop: 'clamp(72px, 10vw, 96px)', paddingBottom: '2rem' }}>
      <div className="container">

        {/* ── Hero ── */}
        <motion.section
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          <div className="hero-card">
            <img
              className="hero-bg"
              src="/briquette-burning.jpeg"
              alt=""
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="hero-overlay" />
            <div className="hero-content">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="overline"
                style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '0.8rem' }}
              >
                Empowering Sustainable Energy
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                style={{ fontSize: 'clamp(2rem, 5.5vw, 3.8rem)', color: '#fff', marginBottom: '1rem', lineHeight: 1.1 }}
              >
                Bridging Producers<br />& Buyers.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', fontSize: '1.05rem', maxWidth: '500px' }}
              >
                Clean, sustainable briquettes from local producers — delivered directly to you.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
              >
                <a
                  href="#products"
                  className="btn-primary"
                  style={{ background: '#fff', color: 'var(--primary)', fontWeight: 700 }}
                >
                  Shop Now <ArrowRight size={16} />
                </a>
                <Link to="/about" className="btn-secondary" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.1)' }}>
                  Our Story
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* ── Stats strip ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1rem',
            marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
          }}
        >
          {STATS.map(s => (
            <motion.div
              key={s.label}
              variants={fade}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--outline)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem 1rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ color: 'var(--primary)', marginBottom: '0.2rem' }}>{s.icon}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.section>

        {/* ── Mission split ── */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="split">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="split-text"
            >
              <motion.p variants={fade} className="overline mb-2">Our Mission</motion.p>
              <motion.h2 variants={fade} style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '1.2rem' }}>
                A Commitment to<br /><em>Sustainability</em>
              </motion.h2>
              <motion.p variants={fade} style={{ marginBottom: '1.5rem' }}>
                We connect local briquette producers directly with buyers, eliminating middlemen and turning agricultural waste into clean energy. Fair prices for sellers, quality products for buyers.
              </motion.p>
              <motion.div variants={fade}>
                <Link to="/about" className="btn-secondary">Learn More</Link>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="split-img"
            >
              <img src="/biomass-mixing-2.jpeg" alt="Students mixing biomass" />
            </motion.div>
          </div>
        </section>

        {/* ── Products ── */}
        <section id="products" style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.8rem)' }}>Featured Products</h2>
            <button
              style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
              onClick={() => setActiveChip('All')}
            >
              See all <ArrowRight size={14} />
            </button>
          </div>

          <div className="chips-row" style={{ marginBottom: '1.5rem' }}>
            {CHIPS.map(chip => (
              <button
                key={chip}
                className={`chip${activeChip === chip ? ' active' : ''}`}
                onClick={() => setActiveChip(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          {displayed.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              <ShoppingBag size={40} style={{ marginBottom: '0.75rem', opacity: 0.4 }} />
              <p>No products in this category yet.</p>
            </div>
          ) : (
            <div className="products-grid">
              {displayed.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="product-card"
                >
                  <img
                    src={card.imageUrl?.startsWith('http') ? card.imageUrl : card.imageUrl}
                    alt={card.title}
                    className="product-card-img"
                    onError={(e) => { e.target.src = '/biomass-mixing-1.jpeg'; }}
                  />
                  <div className="product-card-body">
                    <p className="overline mb-1" style={{ fontSize: '0.72rem' }}>{card.category}</p>
                    <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '0.75rem', lineHeight: 1.3 }}>
                      {card.title}
                    </h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                      <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem', color: 'var(--primary)' }}>
                        ₹{card.price.toFixed(2)}
                      </span>
                      <button
                        className="btn-icon"
                        title="Add to cart"
                        onClick={() => { addToCart(card); navigate('/checkout'); }}
                      >
                        <ShoppingBag size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* ── Platform features ── */}
        <section style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <div style={{ marginBottom: '2rem' }}>
            <p className="overline mb-2">The Platform</p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>The Smart Briquettes Journey</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {[
              { subtitle: 'The Struggle', title: 'Hidden Cost', desc: 'Producers struggle — intermediaries take the lion\'s share, leaving creators with a fraction of their worth.', img: '/sawdust-heap.jpeg' },
              { subtitle: 'The Solution', title: 'Direct Market', desc: 'We eliminate middlemen, enabling sellers to list products, set fair prices, and sell directly to buyers.', img: '/students-press-workshop.jpeg' },
              { subtitle: 'Feature', title: 'Verified Profiles', desc: 'Strict verification guarantees quality and builds deep trust with buyers seeking sustainable fuel.', img: '/press-heating-element-2.jpeg' },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card"
              >
                <img src={f.img} alt={f.title} style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }} />
                <div style={{ padding: '1.25rem' }}>
                  <p className="overline mb-1" style={{ fontSize: '0.72rem' }}>{f.subtitle}</p>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{f.title}</h3>
                  <p style={{ fontSize: '0.9rem' }}>{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Producers CTA ── */}
        <section style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <div className="split" style={{ flexWrap: 'wrap-reverse' }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="split-img"
            >
              <img src="/press-machine-2.jpeg" alt="Local producers" />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="split-text"
            >
              <motion.p variants={fade} className="overline mb-2">Our Sellers</motion.p>
              <motion.h2 variants={fade} style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '1.2rem' }}>
                The Producers
              </motion.h2>
              <motion.p variants={fade} style={{ marginBottom: '1.5rem' }}>
                Local producers of sustainable briquettes turn agricultural waste into clean energy. Join our platform to reach buyers directly and earn fairly for your craft.
              </motion.p>
              <motion.div variants={fade} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/register" className="btn-primary">Become a Seller</Link>
                <Link to="/about" className="btn-secondary">Learn More</Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default Home;
