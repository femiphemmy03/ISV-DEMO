import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { categories, products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Shop.css';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const active = params.get('category') || 'all';

  const filtered = useMemo(() =>
    active === 'all' ? products : products.filter(p => p.category === active),
  [active]);

  const set = (id) => {
    const p = new URLSearchParams(params);
    id === 'all' ? p.delete('category') : p.set('category', id);
    setParams(p);
  };

  return (
    <div className="container shop-page">
      <div className="shop-head">
        <p className="eyebrow">Catalogue</p>
        <h2>All Products</h2>
      </div>
      <div className="shop-layout">
        <aside className="shop-sidebar">
          <h4>Categories</h4>
          <button className={`filter-pill ${active==='all'?'active':''}`} onClick={() => set('all')}>All Products</button>
          {categories.map(c => (
            <button key={c.id} className={`filter-pill ${active===c.id?'active':''}`} onClick={() => set(c.id)}>
              <span>{c.icon}</span>{c.name}
            </button>
          ))}
        </aside>
        <div>
          <p className="results-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</p>
          <div className="product-grid shop-grid">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
