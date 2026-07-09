import { Link } from 'react-router-dom';
export default function Confirmation() {
  const orderId = `ISV-${Math.floor(100000+Math.random()*900000)}`;
  return (
    <div className="container section" style={{ maxWidth:540, margin:'0 auto', textAlign:'center', padding:'64px 20px 80px' }}>
      <div style={{ fontSize:'3rem', marginBottom:12 }}>✅</div>
      <h2 style={{ marginBottom:8 }}>Order sent!</h2>
      <p style={{ color:'var(--muted)', lineHeight:1.65, margin:'0 0 28px' }}>Your order has been sent to ISV via WhatsApp. The team will confirm availability and payment details with you shortly.</p>
      <div style={{ background:'#fff', border:'1px solid var(--line)', borderRadius:16, padding:'20px 24px', marginBottom:28, textAlign:'left' }}>
        {[['Order Ref', orderId], ['Est. Response', 'Within 30 mins'], ['Contact', '+234 703 518 1739']].map(([k,v]) => (
          <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', fontSize:'.9rem', borderBottom:'1px solid var(--line)' }}>
            <span style={{ color:'var(--muted)' }}>{k}</span><strong>{v}</strong>
          </div>
        ))}
      </div>
      <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap', marginBottom:28 }}>
        <Link to="/whatsapp-preview" className="btn btn-primary">Preview Order Tracking</Link>
        <Link to="/catalogue" className="btn btn-outline">Continue Browsing</Link>
      </div>
      <p style={{ fontSize:'.82rem', color:'var(--muted)', display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
        <span className="badge-soon">Coming soon</span> Live order tracking + Flutterwave payment confirmation
      </p>
    </div>
  );
}
