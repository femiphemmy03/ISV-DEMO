import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const product = products.find(p => String(p.id) === id);
  if (!product) return <div className="container section"><p>Not found.</p><Link to="/catalogue" className="btn btn-primary" style={{marginTop:16}}>Back to catalogue</Link></div>;
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0,4);

  return (
    <div className="container section">
      <nav style={{ fontSize:'.82rem', color:'var(--muted)', marginBottom:24 }}>
        <Link to="/">Home</Link> / <Link to="/catalogue">Catalogue</Link> / <span style={{ color:'var(--ink)' }}>{product.name}</span>
      </nav>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'start' }}>
        <div style={{ background:'var(--gold-soft)', borderRadius:20, aspectRatio:'1/1', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'7rem' }}>{product.img}</div>
        <div>
          <h1 style={{ fontSize:'clamp(1.6rem,3vw,2.1rem)', marginBottom:6 }}>{product.name}</h1>
          <p style={{ color:'var(--muted)', fontSize:'.88rem', marginBottom:14 }}>{product.unit}</p>
          <p style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'1.9rem', color:'var(--navy)', marginBottom:18 }}>₦{product.price.toLocaleString()}</p>
          <p style={{ lineHeight:1.75, color:'var(--ink)', marginBottom:24 }}>{product.description}</p>
          <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:28 }}>
            <span style={{ fontWeight:600, fontSize:'.9rem' }}>Qty</span>
            <div style={{ display:'flex', alignItems:'center', border:'1px solid var(--line)', borderRadius:999, overflow:'hidden' }}>
              <button onClick={() => setQty(q => Math.max(1,q-1))} style={{ width:38, height:38, background:'var(--bg)', fontWeight:700, fontSize:'1.1rem' }}>−</button>
              <span style={{ width:40, textAlign:'center', fontWeight:700 }}>{qty}</span>
              <button onClick={() => setQty(q => q+1)} style={{ width:38, height:38, background:'var(--bg)', fontWeight:700, fontSize:'1.1rem' }}>+</button>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12, maxWidth:420 }}>
            <button className="btn btn-primary btn-block" onClick={() => addItem(product,qty)}>Add {qty} to Cart — ₦{(product.price*qty).toLocaleString()}</button>
            <button className="btn btn-gold btn-block" onClick={() => { addItem(product,qty); navigate('/cart'); }}>Add & Go to Cart</button>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <div style={{ marginTop:64 }}>
          <div className="s-head"><span className="eyebrow">Same category</span><h2>Related products</h2></div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16 }}>
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
