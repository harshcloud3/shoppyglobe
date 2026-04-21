import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import './App.css'

// Lazy load components for code splitting
const ProductList = lazy(() => import('./components/ProductList'))
const ProductDetail = lazy(() => import('./components/ProductDetail'))
const Cart = lazy(() => import('./components/Cart'))
const Checkout = lazy(() => import('./components/Checkout'))
const NotFound = lazy(() => import('./components/NotFound'))

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Suspense fallback={
          <div className="loading-fallback">
            <div className="spinner"></div>
            <p>Loading...</p>
          </div>
        }>
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="footer">
        <p>&copy; 2024 ShoppyGlobe. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App