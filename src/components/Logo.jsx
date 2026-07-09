import { Link } from 'react-router-dom';
export default function Logo({ light }) {
  return (
    <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:'10px', textDecoration:'none' }}>
      <div style={{
        width:38, height:38, borderRadius:'50%',
        background: light ? '#fff' : 'var(--navy)',
        border: '2px solid var(--gold)',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'.75rem',
        color: light ? 'var(--navy)' : 'var(--gold)', letterSpacing:'.06em', flexShrink:0
      }}>ISV</div>
      <div style={{ lineHeight:1.15 }}>
        <div style={{ fontFamily:'Sora,sans-serif', fontWeight:800, fontSize:'.95rem', color: light ? '#fff' : 'var(--ink)' }}>
          Integrated Systems
        </div>
        <div style={{ fontFamily:'Sora,sans-serif', fontWeight:700, fontSize:'.78rem', color:'var(--gold)', letterSpacing:'.04em' }}>
          Ventures · Ikeja
        </div>
      </div>
    </Link>
  );
}
