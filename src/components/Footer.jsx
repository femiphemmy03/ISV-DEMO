import { Link } from 'react-router-dom';
import Logo from './Logo';
import { categories } from '../data/products';
export default function Footer() {
  return (
    <footer style={{ background:'var(--ink)', color:'rgba(255,255,255,.75)', marginTop:64 }}>
      <div className="container" style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr 1fr 1fr', gap:32, padding:'56px 20px 40px' }}>
        <div>
          <Logo light />
          <p style={{ fontSize:'.88rem', lineHeight:1.6, margin:'14px 0 18px', color:'rgba(255,255,255,.6)', maxWidth:240 }}>
            Your trusted tech destination in Ikeja, Lagos. Laptops, phones, printers, desktops, projectors and more.
          </p>
          <div style={{ display:'flex', gap:8 }}>
            {['IG','FB','X'].map(s => (
              <a key={s} href="#" style={{ width:32, height:32, border:'1px solid rgba(255,255,255,.18)', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.7rem', fontWeight:700, color:'#fff' }}>{s}</a>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ fontSize:'.72rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--gold)', marginBottom:14 }}>Products</h4>
          <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:9 }}>
            {categories.map(c => <li key={c.id}><Link to={`/catalogue?category=${c.id}`} style={{ fontSize:'.88rem', color:'rgba(255,255,255,.7)' }}>{c.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize:'.72rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--gold)', marginBottom:14 }}>Company</h4>
          <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:9 }}>
            {[['/', 'Home'], ['/catalogue', 'Catalogue'], ['/about', 'About Us'], ['/order', 'Place an Order']].map(([to, l]) => (
              <li key={to}><Link to={to} style={{ fontSize:'.88rem', color:'rgba(255,255,255,.7)' }}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 style={{ fontSize:'.72rem', letterSpacing:'.14em', textTransform:'uppercase', color:'var(--gold)', marginBottom:14 }}>Contact</h4>
          <ul style={{ listStyle:'none', padding:0, margin:0, display:'flex', flexDirection:'column', gap:9, fontSize:'.88rem', color:'rgba(255,255,255,.7)' }}>
            <li>📞 +234 703 518 1739</li>
            <li>📍 Ikeja, Lagos, Nigeria</li>
            <li><a href="https://wa.me/2347035181739" target="_blank" rel="noopener noreferrer" style={{ color:'var(--wa)', fontWeight:600 }}>💬 WhatsApp Us</a></li>
          </ul>
        </div>
      </div>
      <div className="container" style={{ borderTop:'1px solid rgba(255,255,255,.1)', padding:'16px 20px', display:'flex', justifyContent:'space-between', fontSize:'.76rem', color:'rgba(255,255,255,.4)', flexWrap:'wrap', gap:8 }}>
        <span>© {new Date().getFullYear()} Integrated Systems Ventures. All rights reserved.</span>
        <span>Demo build — frontend preview only</span>
      </div>
    </footer>
  );
}
