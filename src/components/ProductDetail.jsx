import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import './ProductDetail.css'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch(`https://dummyjson.com/products/${id}`)
        
        if (!response.ok) {
          throw new Error(`Failed to fetch product: ${response.status}`)
        }
        
        const data = await response.json()
        setProduct(data)
        
      } catch (err) {
        console.error('Error fetching product details:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProductDetail()
  }, [id])

  const handleAddToCart = () => {
    if (product && product.stock > 0) {
      dispatch(addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        brand: product.brand
      }))
    }
  }

  if (loading) {
    return (
      <div className="product-detail-loading">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="product-detail-error">
        <div className="error-icon">⚠️</div>
        <h3>Error Loading Product</h3>
        <p>{error}</p>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Home
        </button>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="product-detail-notfound">
        <h3>Product not found</h3>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Shopping
        </button>
      </div>
    )
  }

  const images = [product.thumbnail, ...(product.images || [])].slice(0, 4)

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate(-1)} className="back-nav-btn">
        ← Back
      </button>
      
      <div className="product-detail-content">
        <div className="product-gallery">
          <div className="main-image">
            <img
              src={images[selectedImage]}
              alt={product.title}
              loading="lazy"
            />
          </div>
          <div className="thumbnail-list">
            {images.map((img, idx) => (
              <button
                key={idx}
                className={`thumbnail ${selectedImage === idx ? 'active' : ''}`}
                onClick={() => setSelectedImage(idx)}
              >
                <img src={img} alt={`${product.title} view ${idx + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info-detail">
          <h1>{product.title}</h1>
          <p className="brand">Brand: {product.brand}</p>
          <p className="category">Category: {product.category}</p>
          
          <div className="rating-section">
            <span className="rating">⭐ {product.rating}</span>
            <span className="reviews">({product.reviews?.length || 0} reviews)</span>
          </div>

          <div className="price-section">
            <span className="current-price">${product.price}</span>
            {product.discountPercentage > 0 && (
              <>
                <span className="original-price">
                  ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                </span>
                <span className="discount">
                  Save {Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="description">{product.description}</p>

          <div className="stock-info">
            {product.stock > 0 ? (
              <span className="in-stock">✓ In Stock ({product.stock} available)</span>
            ) : (
              <span className="out-of-stock">✗ Out of Stock</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="add-to-cart-detail"
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? 'Add to Cart 🛒' : 'Sold Out'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail