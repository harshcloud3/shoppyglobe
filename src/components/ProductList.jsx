import React, { Suspense, lazy } from 'react'
import { useSelector } from 'react-redux'
import useFetchProducts from '../hooks/useFetchProducts'
import { selectFilteredAndSearchedProducts, selectProductsLoading, selectProductsError } from '../store/productsSlice'
import FilterSidebar from './FilterSidebar'
import './ProductList.css'

// Lazy load ProductItem component
const ProductItem = lazy(() => import('./ProductItem'))

const ProductList = () => {
  useFetchProducts() // Fetch products on mount
  
  const filteredProducts = useSelector(selectFilteredAndSearchedProducts)
  const loading = useSelector(selectProductsLoading)
  const error = useSelector(selectProductsError)

  if (loading) {
    return (
      <div className="product-list-loading">
        <div className="spinner"></div>
        <p>Loading amazing products for you...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="product-list-error">
        <div className="error-icon">⚠️</div>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="retry-btn">
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="product-list-wrapper">
      <FilterSidebar />
      
      <div className="product-list-container">
        <div className="product-list-header">
          <div>
            <h2>Our Products</h2>
            <p className="product-count">{filteredProducts.length} products found</p>
          </div>
        </div>
        
        {filteredProducts.length === 0 ? (
          <div className="product-list-empty">
            <div className="empty-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <Suspense key={product.id} fallback={<div className="product-skeleton">Loading...</div>}>
                <ProductItem product={product} />
              </Suspense>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductList