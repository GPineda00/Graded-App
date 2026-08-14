import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartCount } from '../store/CartSlice.jsx'

function CartIcon() {
  return (
    <svg className="cart-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 4h2.4l1.4 8.2a2 2 0 0 0 2 1.7h7.6a2 2 0 0 0 1.9-1.4L20 7H7.2"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <circle cx="10" cy="19" r="1.4" fill="currentColor" />
      <circle cx="17" cy="19" r="1.4" fill="currentColor" />
    </svg>
  )
}

function Header() {
  const itemCount = useSelector(selectCartCount)

  return (
    <header className="site-header">
      <NavLink className="brand-lockup" to="/">
        <div className="brand-mark">PN</div>
        <div className="brand-copy">
          <p className="brand-name">Paradise Nursery</p>
          <p className="brand-tagline">Plants for bright corners and calm rooms</p>
        </div>
      </NavLink>

      <nav className="site-nav" aria-label="Primary navigation">
        <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to="/">
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          to="/plants"
        >
          Plants
        </NavLink>
        <NavLink
          className={({ isActive }) => `cart-link${isActive ? ' active' : ''}`}
          to="/cart"
        >
          <CartIcon />
          <span>Cart</span>
          <span className="cart-count">{itemCount}</span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header