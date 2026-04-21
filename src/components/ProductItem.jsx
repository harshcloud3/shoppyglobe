import React from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { addToCart } from '../store/cartSlice'
import './ProductItem.css'

const ProductItem = ({ product }) => {
  const dispatch = useDispatch()

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      brand: product.brand
    }))
  }

  // Lazy loading for images
  const [imageLoaded, setImageLoaded] = React.useState(false)

  return (
    <div className="product-item">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-container">
          {!imageLoaded && <div className="image-placeholder">📷</div>}
          <img
            src={product.thumbnail}
            alt={product.title}
            className={`product-image ${imageLoaded ? 'loaded' : ''}`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />
          {product.discountPercentage > 10 && (
            <span className="discount-badge">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-brand">{product.brand}</p>
          <div className="product-rating">
            <span className="rating-stars">⭐</span>
            <span>{product.rating}</span>
          </div>
          <div className="product-price-section">
            <span className="product-price">${product.price}</span>
            {product.stock > 0 ? (
              <span className="in-stock">✓ In Stock</span>
            ) : (
              <span className="out-of-stock">Out of Stock</span>
            )}
          </div>
        </div>
      </Link>
      
      <button 
        onClick={handleAddToCart} 
        className="add-to-cart-btn"
        disabled={product.stock === 0}
      >
        {product.stock > 0 ? 'Add to Cart 🛒' : 'Sold Out'}
      </button>
    </div>
  )
}

ProductItem.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
    brand: PropTypes.string,
    rating: PropTypes.number,
    stock: PropTypes.number,
    discountPercentage: PropTypes.number
  }).isRequired
}

export default ProductItem