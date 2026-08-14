import { useState } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import './App.css'
import AboutUs from './components/AboutUs.jsx'
import CartItem from './components/CartItem.jsx'
import Header from './components/Header.jsx'
import ProductList from './components/ProductList.jsx'

function LandingPage({ onGetStartedClick, onViewCartClick }) {
  return (
    <main className="landing-page">
      <section className="landing-panel">
        <p className="eyebrow">Indoor greenery, styled for everyday living</p>
        <h1 className="hero-title">Paradise Nursery</h1>
        <AboutUs />
        <div className="hero-actions">
          <button className="primary-button" type="button" onClick={onGetStartedClick}>
            Get Started
          </button>
          <button className="secondary-link" type="button" onClick={onViewCartClick}>
            View Cart
          </button>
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
  const location = useLocation()
  const navigate = useNavigate()
  const [showProductList, setShowProductList] = useState(
    () => location.pathname === '/plants' || location.pathname === '/cart',
  )

  const handleGetStartedClick = () => {
    setShowProductList(true)
    navigate('/plants')
  }

  const handleViewCartClick = () => {
    setShowProductList(true)
    navigate('/cart')
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <LandingPage
            onGetStartedClick={handleGetStartedClick}
            onViewCartClick={handleViewCartClick}
          />
        }
      />
      <Route element={<ShopLayout />}>
        <Route
          path="/plants"
          element={showProductList ? <ProductList /> : <Navigate replace to="/" />}
        />
        <Route
          path="/cart"
          element={showProductList ? <CartItem /> : <Navigate replace to="/" />}
        />
      </Route>
    </Routes>
  )
}

export default App
