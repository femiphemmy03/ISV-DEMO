import { Link } from 'react-router-dom';
import './WhatsAppPreview.css';

const steps = [
  { label:'Order Confirmed', time:'10:02 AM', done:true },
  { label:'Payment Received', time:'10:05 AM', done:true },
  { label:'Item Being Prepared', time:'10:14 AM', done:true },
  { label:'Out for Delivery', time:'10:31 AM', current:true },
  { label:'Delivered', time:'Pending', done:false },
];

export default function WhatsAppPreview() {
  return (
    <div className="container section">
      <div className="s-head">
        <span className="badge-soon" style={{ marginBottom:12 }}>Future Preview</span>
        <h2>Order tracking, right inside WhatsApp</h2>
        <p style={{ color:'var(--muted)', maxWidth:560, lineHeight:1.65, marginTop:10 }}>
          In the full version, customers receive live order status updates, payment confirmations and delivery alerts — directly in their WhatsApp chat. No app download needed.
        </p>
      </div>

      <div className="wa-preview-layout">
        <div className="wa-mock">
          <div className="wa-header">
            <span>←</span>
            <div className="wa-avatar">ISV</div>
            <div className="wa-titles"><strong>ISV Support</strong><span>online</span></div>
            <span style={{ opacity:.7 }}>📞 ⋮</span>
          </div>
          <div className="wa-body">
            <div className="wb recv">Hi Toheeb! Your order <strong>#ISV-203481</strong> for <strong>HP EliteBook 840 G8</strong> has been confirmed. 🎉</div>
            <div className="wb recv">
              <strong>Order Summary</strong>
              <ul><li>HP EliteBook 840 G8 — ₦285,000</li><li>Targus Laptop Bag — ₦8,500</li><li>Delivery — ₦2,000</li></ul>
              <div style={{ marginTop:8, fontWeight:700, color:'var(--gold)' }}>Total: ₦295,500</div>
            </div>
            <div className="wb recv">✅ Payment of <strong>₦295,500</strong> received via Flutterwave. Thank you!</div>
            <div className="wa-status-card">
              <p style={{ fontSize:'.72rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'.12em', color:'var(--gold)', marginBottom:12 }}>Order Status</p>
              {steps.map((s, i) => (
                <div key={s.label} className={`step ${s.done?'done':''} ${s.current?'current':''}`}>
                  <span className="step-dot" />
                  <div className="step-info">
                    <strong>{s.label}</strong>
                    <span>{s.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="wb recv">🛵 Your rider <strong>Emeka</strong> is on the way — ETA <strong>14 mins</strong>.</div>
            <div className="wb sent">Perfect, thank you! 🙏</div>
          </div>
          <div className="wa-input"><span>Type a message…</span><span className="wa-send">➤</span></div>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div style={{ background:'#fff', border:'1px solid var(--line)', borderRadius:16, padding:22 }}>
            <h3 style={{ fontSize:'1.05rem', marginBottom:12 }}>What this unlocks in Phase 2</h3>
            {[['💳','Flutterwave Payments','Customers pay directly on the website or get a payment link on WhatsApp.'],
              ['📦','Live Order Status','Bot sends automatic status updates at every stage of the order.'],
              ['🛵','Rider Tracking','Live GPS map so customers can see exactly where their delivery is.'],
              ['🔔','Instant Notifications','Payment receipt, dispatch alert and delivery confirmation all on WhatsApp.'],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display:'flex', gap:12, padding:'10px 0', borderBottom:'1px solid var(--line)' }}>
                <span style={{ fontSize:'1.3rem', flexShrink:0 }}>{icon}</span>
                <div><strong style={{ fontSize:'.88rem', display:'block', marginBottom:2 }}>{title}</strong><span style={{ fontSize:'.78rem', color:'var(--muted)', lineHeight:1.5 }}>{desc}</span></div>
              </div>
            ))}
          </div>
          <Link to="/rider-preview" className="btn btn-primary">Preview Rider Tracking →</Link>
          <Link to="/catalogue" className="btn btn-outline">Back to Catalogue</Link>
        </div>
      </div>
    </div>
  );
}
