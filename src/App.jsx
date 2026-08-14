import { Link, Outlet, Route, Routes } from 'react-router-dom'
import './App.css'
import AboutUs from './components/AboutUs.jsx'
import CartItem from './components/CartItem.jsx'
import Header from './components/Header.jsx'
import ProductList from './components/ProductList.jsx'

function LandingPage() {
  return (
    <main className="landing-page">
      <section className="landing-panel">
        <p className="eyebrow">Indoor greenery, styled for everyday living</p>
        <h1 className="hero-title">Paradise Nursery</h1>
        <AboutUs />
        <div className="hero-actions">
          <Link className="primary-button" to="/plants">
            Get Started
          </Link>
          <Link className="secondary-link" to="/cart">
            View Cart
          </Link>
        </div>
      </section>
    </main>
  )
}

function ShopLayout() {
  return (
    <div className="shop-layout">
      <Header />
      <main className="content-shell">
        <Outlet />
      </main>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<ShopLayout />}>
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Route>
    </Routes>
  )
}

export default App
