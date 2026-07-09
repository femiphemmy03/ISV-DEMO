import { Link } from 'react-router-dom';

export default function RiderPreview() {
  return (
    <div className="container section">
      <div className="s-head">
        <span className="badge-soon" style={{ marginBottom:12 }}>Future Preview</span>
        <h2>Watch your rider in real time</h2>
        <p style={{ color:'var(--muted)', maxWidth:540, lineHeight:1.65, marginTop:10 }}>In the full version, customers will see their rider's live GPS location on a map as the delivery moves toward them.</p>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:24, marginTop:28, alignItems:'start' }}>
        {/* Map placeholder */}
        <div style={{ position:'relative', background:'#EEF0FF', borderRadius:20, aspectRatio:'4/3', overflow:'hidden', border:'1px solid var(--line)' }}>
          <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)', backgroundSize:'38px 38px', opacity:.6 }} />
          {/* route line */}
          <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%' }} viewBox="0 0 400 300">
            <path d="M60 60 Q200 40 260 150 Q300 220 340 240" stroke="var(--navy)" strokeWidth="2.5" strokeDasharray="8 5" fill="none" opacity=".5"/>
          </svg>
          {[['🏠','ISV Store','8%','10%'],['🛵','Emeka','52%','48%'],['📍','You','80%','75%']].map(([icon,label,left,top]) => (
            <div key={label} style={{ position:'absolute', left, top, display:'flex', flexDirection:'column', alignItems:'center', filter:'drop-shadow(0 3px 6px rgba(0,0,0,.15))' }}>
              <span style={{ fontSize:'1.8rem' }}>{icon}</span>
              <span style={{ background:'#fff', padding:'2px 8px', borderRadius:999, fontSize:'.68rem', fontWeight:700, marginTop:2, whiteSpace:'nowrap', color:'var(--ink)', boxShadow:'0 2px 8px rgba(0,0,0,.1)' }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Rider card */}
        <div style={{ background:'#fff', border:'1px solid var(--line)', borderRadius:16, padding:22, display:'flex', flexDirection:'column', gap:16 }}>
          <div>
            <span className="badge-soon">Out for Delivery</span>
            <h3 style={{ fontSize:'1.3rem', marginTop:10 }}>Arriving in 14 mins</h3>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 0', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)' }}>
            <div style={{ width:48, height:48, borderRadius:'50%', background:'var(--gold-soft)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'.95rem', color:'var(--ink)' }}>EM</div>
            <div><strong style={{ display:'block' }}>Emeka Johnson</strong><span style={{ fontSize:'.78rem', color:'var(--muted)' }}>Delivery Rider · Bike</span></div>
          </div>
          {[['Order Ref','ISV-203481'],['Distance','3.1 km away'],['Vehicle','Bike · LAG-512-KY']].map(([k,v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between', fontSize:'.88rem', padding:'6px 0', borderBottom:'1px solid var(--line)' }}>
              <span style={{ color:'var(--muted)' }}>{k}</span><strong>{v}</strong>
            </div>
          ))}
          <button className="btn btn-ghost btn-block" disabled style={{ opacity:.4 }}>📞 Call Rider (Coming Soon)</button>
        </div>
      </div>

      <div style={{ display:'flex', gap:12, marginTop:28, flexWrap:'wrap' }}>
        <Link to="/whatsapp-preview" className="btn btn-outline">← WhatsApp tracking</Link>
        <Link to="/catalogue" className="btn btn-primary">Back to Catalogue</Link>
      </div>
    </div>
  );
}
