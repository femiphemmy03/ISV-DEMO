import { Link } from 'react-router-dom';
import { categories, products } from '../data/products';
import ProductCard from '../components/ProductCard';
import toheebImg from '../assets/toheebImg.js';
import './Home.css';

const featured = products.filter(p => [1,5,9,15,18,21,7,13].includes(p.id));

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow" style={{ color:'var(--gold-mid)' }}>Ikeja · Lagos · Nigeria</span>
            <h1>Your <span className="hero-gold">Tech</span><br/>Destination<br/>in Ikeja.</h1>
            <p className="hero-sub">Laptops, phones, printers, desktops and projectors — quality technology at honest prices, with fast delivery across Lagos and seamless WhatsApp ordering.</p>
            <div className="hero-btns">
              <Link to="/catalogue" className="btn btn-gold">Browse Catalogue</Link>
              <a href="https://wa.me/2347035181739?text=Hi%20ISV!%20I%20want%20to%20enquire%20about%20your%20products." target="_blank" rel="noopener noreferrer" className="btn" style={{ background:'rgba(255,255,255,.12)', color:'#fff', border:'1.5px solid rgba(255,255,255,.3)' }}>
                Chat on WhatsApp
              </a>
            </div>
            <div className="hero-stats">
              <div><strong>22+</strong><span>products in stock</span></div>
              <div><strong>6</strong><span>categories</span></div>
              <div><strong>Fast</strong><span>Lagos delivery</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-img-wrap">
              <img src={toheebImg} alt="Toheeb — Founder, ISV" />
            </div>
            <div className="hero-badge">
              <strong>Toheeb Adewale</strong>
              <span>Founder, ISV · Ikeja</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container section">
        <div className="s-head">
          <span className="eyebrow">Browse by category</span>
          <h2>Everything you need</h2>
        </div>
        <div className="cat-grid">
          {categories.map(c => (
            <Link to={`/catalogue?category=${c.id}`} key={c.id} className="cat-card">
              <span className="cat-icon">{c.icon}</span>
              <span className="cat-name">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container section">
        <div className="s-head">
          <span className="eyebrow">Popular picks</span>
          <h2>Featured products</h2>
        </div>
        <div className="prod-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div style={{ display:'flex', justifyContent:'center', marginTop:28 }}>
          <Link to="/catalogue" className="btn btn-outline">View full catalogue</Link>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust-strip">
        <div className="container trust-inner">
          {[['🛡️','Genuine Products','Every item verified and quality-checked before delivery.'],
            ['⚡','Fast Delivery','We deliver across Lagos — same day for select orders.'],
            ['💬','WhatsApp Support','Reach us anytime. We respond fast and treat every customer with care.'],
            ['💳','Easy Payment','Bank transfer, POS and card payments accepted. Phase 2 adds Flutterwave.']
          ].map(([icon, title, desc]) => (
            <div key={title} className="trust-item">
              <span className="trust-icon">{icon}</span>
              <strong>{title}</strong>
              <span>{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* VISION STRIP */}
      <section className="container section">
        <div className="vision-strip">
          <div className="vision-text">
            <span className="badge-soon">Coming Soon</span>
            <h3>Order, pay & track via WhatsApp.</h3>
            <p>Full version includes Flutterwave payment processing, real-time order updates and delivery tracking — all through WhatsApp. No app needed.</p>
            <div style={{ display:'flex', gap:12, flexWrap:'wrap', marginTop:20 }}>
              <Link to="/whatsapp-preview" className="btn btn-ghost" style={{ background:'rgba(255,255,255,.1)', color:'#fff' }}>Preview WA tracking</Link>
              <Link to="/catalogue" className="btn" style={{ background:'var(--gold)', color:'var(--ink)' }}>Browse Catalogue</Link>
            </div>
          </div>
          <div className="vision-phone">
            <div style={{ width:'40%', height:6, background:'var(--wa)', borderRadius:4, marginBottom:14 }} />
            <div className="vb">Your HP Laptop order is confirmed ✅</div>
            <div className="vb">Payment received via Flutterwave 💳</div>
            <div className="vb">Rider is 10 mins away 🛵</div>
            <div className="vb sent">Thank you! 🙏</div>
          </div>
        </div>
      </section>
    </div>
  );
}
