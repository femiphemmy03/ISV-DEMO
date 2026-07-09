import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const DELIVERY = 2000;
const PHONE = '2347035181739';

export default function Order() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', phone:'', address:'', product:'', model:'', notes:'' });
  const total = subtotal + (items.length ? DELIVERY : 0);
  const hasCart = items.length > 0;

  const field = (label, id, type='text', placeholder='', options=null) => (
    <div key={id} style={{ display:'flex', flexDirection:'column', gap:6 }}>
      <label style={{ fontSize:'.82rem', fontWeight:600 }}>{label}</label>
      {options
        ? <select id={id} value={form[id]||''} onChange={e=>setForm({...form,[id]:e.target.value})} style={inputStyle}><option value="">— Select —</option>{options.map(o=><option key={o}>{o}</option>)}</select>
        : type==='textarea'
          ? <textarea id={id} rows={2} placeholder={placeholder} value={form[id]||''} onChange={e=>setForm({...form,[id]:e.target.value})} style={{...inputStyle,resize:'vertical'}}/>
          : <input type={type} id={id} placeholder={placeholder} value={form[id]||''} onChange={e=>setForm({...form,[id]:e.target.value})} style={inputStyle}/>
      }
    </div>
  );

  const buildMsg = () => {
    const lines = hasCart
      ? items.map(i=>`• ${i.name} x${i.qty} — ₦${(i.price*i.qty).toLocaleString()}`)
      : [`• ${form.product}${form.model ? ' — '+form.model : ''}`];
    return [
      'Hello ISV! I would like to place an order:',
      '',
      ...lines,
      '',
      hasCart ? `Subtotal: ₦${subtotal.toLocaleString()}\nDelivery: ₦${DELIVERY.toLocaleString()}\nTotal: ₦${total.toLocaleString()}` : '',
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Delivery Address: ${form.address}`,
      form.notes ? `Notes: ${form.notes}` : '',
      '',
      'Please confirm availability and payment details. Thank you!',
    ].filter(l=>l!==null).join('\n');
  };

  const submit = () => {
    if (!form.name || !form.phone || !form.address || (!hasCart && !form.product)) {
      alert('Please fill in all required fields.');
      return;
    }
    const msg = encodeURIComponent(buildMsg());
    window.open(`https://wa.me/${PHONE}?text=${msg}`, '_blank');
    if (hasCart) { clearCart(); navigate('/confirmation'); }
    else navigate('/confirmation');
  };

  return (
    <div className="container section">
      <div className="s-head">
        <span className="eyebrow">Place an order</span>
        <h2>Order via WhatsApp</h2>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:28, alignItems:'start' }}>
        <div style={{ background:'#fff', border:'1px solid var(--line)', borderRadius:16, padding:28, display:'flex', flexDirection:'column', gap:16 }}>
          <h3 style={{ fontSize:'1.05rem' }}>Your details</h3>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
            {field('Full Name *','name','text','e.g. Amaka Obi')}
            {field('Phone Number *','phone','tel','e.g. 0803 000 0000')}
          </div>
          {field('Delivery Address *','address','textarea','House no., street, area, Lagos')}
          {!hasCart && (<>
            {field('Product Category *','product','text','',['Laptop','Smartphone','Printer','Desktop Computer','Projector','Accessory / Part','Other'])}
            {field('Specific Model / Description','model','text','e.g. HP EliteBook 840, 16GB RAM')}
          </>)}
          {field('Additional Notes','notes','textarea','Any other info — colour preference, budget, urgency etc.')}
          <div style={{ background:'var(--gold-soft)', borderRadius:10, padding:'12px 14px', fontSize:'.82rem', color:'#7A5A00', lineHeight:1.5 }}>
            ✅ Clicking <strong>"Order via WhatsApp"</strong> opens a WhatsApp chat with your order details pre-filled. Our team will confirm availability, pricing and payment within minutes.
          </div>
          <div style={{ background:hasCart?'#EEF0FF':'var(--bg)', borderRadius:10, padding:'12px 14px', fontSize:'.8rem', color:'var(--muted)', lineHeight:1.5 }}>
            <span className="badge-soon" style={{ marginBottom:6, display:'inline-flex' }}>Coming soon</span><br/>
            Flutterwave card & bank payment directly on this page — available in the full backend version.
          </div>
        </div>

        <div style={{ background:'#fff', border:'1px solid var(--line)', borderRadius:16, padding:24, position:'sticky', top:84 }}>
          <h3 style={{ marginBottom:14, fontSize:'1.05rem' }}>Order Summary</h3>
          {hasCart ? (
            <div style={{ display:'flex', flexDirection:'column', gap:8, borderBottom:'1px solid var(--line)', paddingBottom:12, marginBottom:8 }}>
              {items.map(i => (
                <div key={i.id} style={{ display:'flex', justifyContent:'space-between', fontSize:'.84rem' }}>
                  <span>{i.name} <em style={{ color:'var(--muted)', fontStyle:'normal' }}>x{i.qty}</em></span>
                  <span>₦{(i.price*i.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize:'.84rem', color:'var(--muted)', marginBottom:12 }}>Fill in the product you want and we'll handle the rest.</p>
          )}
          {hasCart && [['Subtotal',`₦${subtotal.toLocaleString()}`],['Delivery',`₦${DELIVERY.toLocaleString()}`]].map(([k,v])=>(
            <div key={k} style={{ display:'flex', justifyContent:'space-between', fontSize:'.88rem', padding:'7px 0', color:'var(--muted)' }}><span>{k}</span><span>{v}</span></div>
          ))}
          {hasCart && <div style={{ display:'flex', justifyContent:'space-between', fontWeight:700, fontSize:'1.05rem', padding:'12px 0 0', borderTop:'1px solid var(--line)', marginTop:6 }}><span>Total</span><span style={{ color:'var(--navy)' }}>₦{total.toLocaleString()}</span></div>}
          <button onClick={submit} style={{ marginTop:18, width:'100%', background:'var(--wa)', color:'#fff', border:'none', borderRadius:999, padding:14, fontFamily:'Inter,sans-serif', fontSize:'.94rem', fontWeight:700, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:10 }}>
            <svg viewBox="0 0 32 32" width="18" height="18" fill="#fff"><path d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.6 1.9 6.5L4 29l7.7-2c1.9 1 4.1 1.6 6.3 1.6 6.6 0 12-5.4 12-12S22.6 3 16 3zm6.1 13.5c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.1-.2.3-.8 1.1-1 1.3-.2.2-.4.2-.7.1-1-.4-2-1-2.9-1.9-.8-.8-1.4-1.7-1.8-2.6-.1-.3 0-.5.1-.7.2-.2.5-.5.7-.7.2-.2.3-.4.1-.7-.1-.3-.7-1.7-1-2.3-.2-.5-.5-.4-.7-.4h-.7c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.3 3.6 5.7 4.9 2.8 1.1 3.4.9 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg>
            Confirm & Order via WhatsApp
          </button>
          {!hasCart && <Link to="/catalogue" style={{ display:'block', textAlign:'center', marginTop:12, fontSize:'.82rem', color:'var(--muted)' }}>or browse catalogue first →</Link>}
        </div>
      </div>
    </div>
  );
}

const inputStyle = { fontFamily:'Inter,sans-serif', border:'1px solid var(--line)', borderRadius:10, padding:'11px 14px', fontSize:'.9rem', color:'var(--ink)', background:'var(--bg)' };
