import toheebImg from '../assets/toheebImg.js';

export default function About() {
  return (
    <div className="container section">
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.2fr', gap:52, alignItems:'start' }}>
        <div style={{ borderRadius:20, overflow:'hidden', aspectRatio:'3/4', boxShadow:'0 20px 48px -20px rgba(0,0,0,.22)', border:'3px solid var(--gold-soft)' }}>
          <img src={toheebImg} alt="Toheeb — Founder, ISV" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top' }} />
        </div>
        <div>
          <span className="eyebrow">About ISV</span>
          <h2 style={{ fontSize:'clamp(1.7rem,3vw,2.3rem)', margin:'10px 0 18px' }}>Tech you can trust,<br/>from someone you know.</h2>
          <p style={{ color:'var(--muted)', lineHeight:1.75, marginBottom:14 }}>Integrated Systems Ventures is Ikeja's go-to destination for quality technology. Founded by Toheeb, ISV was built on a simple belief: every Nigerian deserves access to reliable tech at honest prices — without the stress of fake products or poor service.</p>
          <p style={{ color:'var(--muted)', lineHeight:1.75, marginBottom:24 }}>We stock laptops, smartphones, printers, desktop computers, projectors and accessories. Whether you're a student, professional or business owner, ISV has you covered.</p>

          <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:28 }}>
            {[['🛡️','Genuine Products Only','Every item is sourced from trusted suppliers, verified before delivery.'],
              ['⚡','Fast Delivery in Lagos','Order today, get it fast. We partner with reliable dispatch riders.'],
              ['💬','WhatsApp-First Support','Chat with us anytime. We respond fast and handle every order personally.'],
              ['🔧','After-Sales Support','We don\'t disappear after the sale. ISV stands by every product sold.'],
            ].map(([icon,title,desc]) => (
              <div key={title} style={{ display:'flex', gap:12, background:'var(--bg)', borderRadius:12, padding:'13px 16px' }}>
                <span style={{ fontSize:'1.3rem', flexShrink:0 }}>{icon}</span>
                <div><strong style={{ fontSize:'.9rem', display:'block', marginBottom:3 }}>{title}</strong><span style={{ fontSize:'.8rem', color:'var(--muted)', lineHeight:1.5 }}>{desc}</span></div>
              </div>
            ))}
          </div>

          <div style={{ background:'#fff', border:'1px solid var(--line)', borderRadius:14, padding:20 }}>
            <h3 style={{ fontSize:'.95rem', marginBottom:14 }}>Get in Touch</h3>
            {[['📞','Phone','+234 703 518 1739'],['📍','Location','Ikeja, Lagos, Nigeria'],['💬','WhatsApp','wa.me/2347035181739']].map(([icon,label,val]) => (
              <div key={label} style={{ display:'flex', gap:12, padding:'9px 0', borderBottom:'1px solid var(--line)', fontSize:'.88rem', alignItems:'center' }}>
                <span style={{ fontSize:'1.1rem', width:24 }}>{icon}</span>
                <span style={{ color:'var(--muted)', minWidth:80 }}>{label}</span>
                {label==='WhatsApp'
                  ? <a href={`https://${val}`} target="_blank" rel="noopener noreferrer" style={{ color:'var(--wa)', fontWeight:600 }}>{val}</a>
                  : <strong>{val}</strong>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
