import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
export default function ProductCard({ product }) {
  const { addItem } = useCart();
  return (
    <div style={{ background:'var(--card)', border:'1px solid var(--line)', borderRadius:14, overflow:'hidden', display:'flex', flexDirection:'column', transition:'transform .18s, box-shadow .18s' }}
      onMouseOver={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 14px 32px -16px rgba(14,14,26,.22)'; }}
      onMouseOut={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow=''; }}>
      <Link to={`/product/${product.id}`}>
        <div style={{ background:'var(--gold-soft)', height:160, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3rem' }}>{product.img}</div>
      </Link>
      <div style={{ padding:14, display:'flex', flexDirection:'column', gap:4, flex:1 }}>
        <Link to={`/product/${product.id}`} style={{ fontWeight:700, fontSize:'.9rem', color:'var(--ink)', lineHeight:1.35, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden', minHeight:'2.5em' }}>{product.name}</Link>
        <span style={{ fontSize:'.74rem', color:'var(--muted)' }}>{product.unit}</span>
        <div style={{ marginTop:10, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <span style={{ fontFamily:'Sora,sans-serif', fontWeight:800, color:'var(--navy)', fontSize:'1.05rem' }}>₦{product.price.toLocaleString()}</span>
          <button onClick={() => addItem(product, 1)} style={{ background:'var(--gold-soft)', color:'var(--gold)', border:'none', borderRadius:999, padding:'7px 14px', fontSize:'.76rem', fontWeight:700, cursor:'pointer' }}>+ Add</button>
        </div>
      </div>
    </div>
  );
}
