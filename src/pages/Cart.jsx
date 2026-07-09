import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const DELIVERY = 2000;

export default function Cart() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const navigate = useNavigate();
  const total = items.length > 0 ? subtotal + DELIVERY : 0;

  if (items.length === 0) return (
    <div className="container section" style={{ textAlign:'center', padding:'100px 20px', display:'flex', flexDirection:'column', alignItems:'center', gap:8 }}>
      <span style={{ fontSize:'3rem' }}>🛒</span>
      <h2 style={{ marginTop:8 }}>Your cart is empty</h2>
      <p style={{ color:'var(--muted)', marginBottom:24 }}>You haven't added any products yet.</p>
      <Link to="/catalogue" className="btn btn-primary">Browse Catalogue</Link>
    </div>
  );

  return (
    <div className="container section">
      <div className="s-head"><span className="eyebrow">{items.length} item{items.length!==1?'s':''}</span><h2>Your Cart</h2></div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 340px', gap:28, alignItems:'start' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {items.map(item => (
            <div key={item.id} style={{ display:'grid', gridTemplateColumns:'72px 1fr auto auto', gap:16, alignItems:'center', background:'#fff', border:'1px solid var(--line)', borderRadius:14, padding:14 }}>
              <div style={{ width:72, height:72, background:'var(--gold-soft)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem' }}>{item.img}</div>
              <div>
                <Link to={`/product/${item.id}`} style={{ fontWeight:700, fontSize:'.9rem' }}>{item.name}</Link>
                <p style={{ fontSize:'.74rem', color:'var(--muted)', margin:'2px 0 6px' }}>{item.unit}</p>
                <button onClick={() => removeItem(item.id)} style={{ background:'none', color:'var(--gold)', fontWeight:600, fontSize:'.76rem', padding:0 }}>Remove</button>
              </div>
              <div style={{ display:'flex', alignItems:'center', border:'1px solid var(--line)', borderRadius:999, overflow:'hidden' }}>
                <button onClick={() => updateQty(item.id, item.qty-1)} style={{ width:32, height:32, background:'var(--bg)', fontWeight:700 }}>−</button>
                <span style={{ width:32, textAlign:'center', fontWeight:700, fontSize:'.9rem' }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty+1)} style={{ width:32, height:32, background:'var(--bg)', fontWeight:700 }}>+</button>
              </div>
              <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'1rem', color:'var(--navy)', minWidth:90, textAlign:'right' }}>₦{(item.price*item.qty).toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div style={{ background:'#fff', border:'1px solid var(--line)', borderRadius:16, padding:24, position:'sticky', top:84 }}>
          <h3 style={{ marginBottom:18 }}>Order Summary</h3>
          {[['Subtotal', `₦${subtotal.toLocaleString()}`], ['Delivery fee', `₦${DELIVERY.toLocaleString()}`]].map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', fontSize:'.9rem', padding:'8px 0', color:'var(--muted)' }}><span>{k}</span><span>{v}</span></div>
          ))}
          <div style={{ display:'flex', justifyContent:'space-between', fontWeight:700, fontSize:'1.05rem', padding:'14px 0 0', borderTop:'1px solid var(--line)', marginTop:8 }}>
            <span>Total</span><span style={{ color:'var(--navy)' }}>₦{total.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop:18 }} onClick={() => navigate('/order')}>Proceed to Order</button>
          <Link to="/catalogue" style={{ display:'block', textAlign:'center', marginTop:14, fontSize:'.84rem', color:'var(--muted)' }}>← Continue browsing</Link>
        </div>
      </div>
    </div>
  );
}
