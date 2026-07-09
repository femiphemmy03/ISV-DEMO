import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Catalogue() {
  const [searchParams, setSearchParams] = useSearchParams();
  const active = searchParams.get('category') || 'all';
  const filtered = useMemo(() => active === 'all' ? products : products.filter(p => p.category === active), [active]);
  const setCategory = id => { const sp = new URLSearchParams(searchParams); id === 'all' ? sp.delete('category') : sp.set('category', id); setSearchParams(sp); };

  return (
    <div className="container section">
      <div className="s-head">
        <span className="eyebrow">All products</span>
        <h2>Our Catalogue</h2>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'200px 1fr', gap:28, alignItems:'start' }}>
        <aside style={{ display:'flex', flexDirection:'column', gap:8, position:'sticky', top:84 }}>
          <p style={{ fontSize:'.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'.14em', color:'var(--muted)', marginBottom:4 }}>Categories</p>
          {[{id:'all',name:'All Products',icon:'🗂️'}, ...categories].map(c => (
            <button key={c.id} onClick={() => setCategory(c.id)}
              style={{ display:'flex', alignItems:'center', gap:8, background: active===c.id ? 'var(--navy)' : '#fff', color: active===c.id ? '#fff' : 'var(--ink)', border:'1px solid var(--line)', borderRadius:10, padding:'11px 14px', fontSize:'.86rem', fontWeight:600, cursor:'pointer', textAlign:'left', transition:'background .15s' }}>
              <span>{c.icon}</span>{c.name}
            </button>
          ))}
        </aside>
        <div>
          <p style={{ fontSize:'.82rem', color:'var(--muted)', marginBottom:16 }}>{filtered.length} item{filtered.length!==1?'s':''}</p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
