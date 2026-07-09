import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';
import { useCart } from '../context/CartContext';
import './Header.css';

export default function Header() {
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className={`nav ${open ? 'open' : ''}`}>
          {[['/', 'Home'], ['/catalogue', 'Catalogue'], ['/about', 'About']].map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <div className="header-right">
          <Link to="/cart" className="cart-btn" aria-label="Cart">
            🛒 {itemCount > 0 && <span className="badge">{itemCount}</span>}
          </Link>
          <Link to="/order" className="btn btn-gold" style={{ padding:'9px 20px', fontSize:'.84rem' }}>Order Now</Link>
          <button className="burger" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <span/><span/><span/>
          </button>
        </div>
      </div>
    </header>
  );
}
