import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilters, resetFilters, selectCurrentFilters, selectAvailableCategories } from '../store/productsSlice'
import './FilterSidebar.css'

const FilterSidebar = () => {
  const dispatch = useDispatch()
  const currentFilters = useSelector(selectCurrentFilters)
  const categories = useSelector(selectAvailableCategories)

  const handleFilterChange = (filterName, value) => {
    dispatch(setFilters({ [filterName]: value }))
  }

  const handlePriceChange = (type, value) => {
    const numValue = parseFloat(value) || 0
    if (type === 'min') {
      dispatch(setFilters({ minPrice: numValue }))
    } else {
      dispatch(setFilters({ maxPrice: numValue }))
    }
  }

  const handleResetAll = () => {
    dispatch(resetFilters())
  }

  return (
    <aside className="filter-sidebar">
      <div className="filter-header">
        <h3>Filter Products</h3>
        <button onClick={handleResetAll} className="reset-filter-btn">
          Reset All
        </button>
      </div>

      {/* Category Filter */}
      <div className="filter-group">
        <label className="filter-label">Category</label>
        <select 
          value={currentFilters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="filter-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range Filter */}
      <div className="filter-group">
        <label className="filter-label">Price Range</label>
        <div className="price-inputs">
          <div className="price-input">
            <span>Min</span>
            <input
              type="number"
              placeholder="Min"
              value={currentFilters.minPrice || ''}
              onChange={(e) => handlePriceChange('min', e.target.value)}
              min="0"
              className="price-field"
            />
          </div>
          <span className="price-separator">-</span>
          <div className="price-input">
            <span>Max</span>
            <input
              type="number"
              placeholder="Max"
              value={currentFilters.maxPrice || ''}
              onChange={(e) => handlePriceChange('max', e.target.value)}
              min="0"
              className="price-field"
            />
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="filter-group">
        <label className="filter-label">Minimum Rating</label>
        <div className="rating-filter">
          {[0, 1, 2, 3, 4].map(rating => (
            <button
              key={rating}
              className={`rating-btn ${currentFilters.minRating === rating ? 'active' : ''}`}
              onClick={() => handleFilterChange('minRating', rating)}
            >
              {rating === 0 ? 'Any' : `${rating}+ ⭐`}
            </button>
          ))}
        </div>
      </div>

      {/* Sort By */}
      <div className="filter-group">
        <label className="filter-label">Sort By</label>
        <select 
          value={currentFilters.sortBy}
          onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          className="filter-select"
        >
          <option value="default">Default</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Active Filters Summary */}
      {(currentFilters.category !== 'all' || 
        currentFilters.minPrice > 0 || 
        currentFilters.maxPrice < 10000 || 
        currentFilters.minRating > 0 ||
        currentFilters.sortBy !== 'default') && (
        <div className="active-filters">
          <p className="active-filters-title">Active Filters:</p>
          <div className="filter-tags">
            {currentFilters.category !== 'all' && (
              <span className="filter-tag">
                {currentFilters.category}
                <button onClick={() => handleFilterChange('category', 'all')}>×</button>
              </span>
            )}
            {(currentFilters.minPrice > 0 || currentFilters.maxPrice < 10000) && (
              <span className="filter-tag">
                ₹{currentFilters.minPrice} - ₹{currentFilters.maxPrice}
                <button onClick={() => {
                  dispatch(setFilters({ minPrice: 0, maxPrice: 10000 }))
                }}>×</button>
              </span>
            )}
            {currentFilters.minRating > 0 && (
              <span className="filter-tag">
                {currentFilters.minRating}+ Stars
                <button onClick={() => handleFilterChange('minRating', 0)}>×</button>
              </span>
            )}
          </div>
        </div>
      )}
    </aside>
  )
}

export default FilterSidebar