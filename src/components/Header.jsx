import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectCartTotalQuantity } from '../store/cartSlice'
import { setSearchTerm } from '../store/productsSlice'
import './Header.css'

const Header = () => {
  const cartQuantity = useSelector(selectCartTotalQuantity)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [localSearch, setLocalSearch] = useState('')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    dispatch(setSearchTerm(localSearch))
    navigate('/')
  }

  const handleClearSearch = () => {
    setLocalSearch('')
    dispatch(setSearchTerm(''))
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🛒</span>
          <span className="logo-text">ShoppyGlobe</span>
        </Link>

        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="search-input"
          />
          {localSearch && (
            <button type="button" onClick={handleClearSearch} className="search-clear">
              ✕
            </button>
          )}
          <button type="submit" className="search-btn">
            🔍
          </button>
        </form>

        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/cart" className="nav-link cart-link">
            🛍️ Cart
            {cartQuantity > 0 && (
              <span className="cart-badge">{cartQuantity}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header